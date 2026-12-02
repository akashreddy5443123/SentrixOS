from typing import Any, Dict
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.employee import Employee
from app.models.project import Task, Allocation
from app.models.scoring import Decision
from app.models.user import User
from app.schemas.allocation import (
    RecommendRequest,
    RecommendResponse,
    ApproveAllocationRequest
)
from app.auth.security import get_current_user
from app.auth.permissions import require_role
from app.services.allocation_engine import recommend_for_task
from app.services.audit import log_action

router = APIRouter(prefix="/allocation", tags=["Resource Optimization"])

@router.post("/recommend", response_model=RecommendResponse)
def recommend(
    payload: RecommendRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Calls recommend_for_task() to compute Stage 1 (hard filter) + Stage 2 (scoring) rankings.
    Also creates a Decision row (type 'resourcing') holding the proposal so it is tracked in Decision Inbox.
    """
    ranked_candidates = recommend_for_task(
        db=db,
        required_skills=payload.required_skills,
        required_hours=payload.required_hours,
        window_start=payload.window_start,
        window_end=payload.window_end
    )

    # Persist as pending decision in Decision Inbox
    top_candidate = ranked_candidates[0]["name"] if ranked_candidates else "None"
    decision = Decision(
        type="resourcing",
        status="pending",
        target_entity="task" if payload.task_id else "resourcing",
        target_id=payload.task_id or (payload.project_id or "resourcing-run"),
        proposal_data={
            "task_id": payload.task_id,
            "project_id": payload.project_id,
            "required_skills": payload.required_skills,
            "required_hours": payload.required_hours,
            "window_start": payload.window_start.isoformat(),
            "window_end": payload.window_end.isoformat(),
            "recommended_candidate": top_candidate,
            "candidates": ranked_candidates
        },
        requires_justification=False
    )
    db.add(decision)
    db.commit()
    db.refresh(decision)

    return RecommendResponse(
        task_id=payload.task_id,
        decision_id=decision.decision_id,
        candidates=ranked_candidates
    )

@router.post("/approve", status_code=status.HTTP_200_OK)
def approve_allocation(
    payload: ApproveAllocationRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Manager assigns a candidate to a task (top-ranked or manager override).
    Creates an Allocation row, updates task.assigned_employee_id, and writes to audit_log.
    """
    task = db.query(Task).filter(Task.task_id == payload.task_id).first()
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task '{payload.task_id}' not found"
        )

    employee = db.query(Employee).filter(Employee.employee_id == payload.employee_id).first()
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee '{payload.employee_id}' not found"
        )

    before_val = {"assigned_employee_id": task.assigned_employee_id}

    # Update task assignment
    task.assigned_employee_id = employee.employee_id
    if task.status == "todo":
        task.status = "in_progress"

    # Create allocation record
    alloc = Allocation(
        employee_id=employee.employee_id,
        project_id=task.project_id,
        task_id=task.task_id,
        allocation_pct=payload.allocation_pct or 100.0,
        start_date=payload.start_date or task.expected_start_date,
        end_date=payload.end_date or task.deadline
    )
    db.add(alloc)
    db.commit()
    db.refresh(alloc)
    db.refresh(task)

    # If any pending decision exists for this task, resolve it
    pending_dec = db.query(Decision).filter(
        Decision.target_id == task.task_id,
        Decision.status == "pending"
    ).first()
    if pending_dec:
        pending_dec.status = "approved"
        pending_dec.actor_id = current_user.id
        db.commit()

    # Log to audit_log
    after_val = {
        "assigned_employee_id": employee.employee_id,
        "employee_name": employee.name,
        "allocation_pct": alloc.allocation_pct
    }
    log_action(
        db=db,
        actor_id=current_user.id,
        action_type="ALLOCATION_APPROVED",
        target_entity="task",
        target_id=task.task_id,
        before_value=before_val,
        after_value=after_val,
        justification_note=f"Assigned {employee.name} to {task.name or task.task_id}"
    )

    return {
        "status": "success",
        "message": f"Assigned {employee.name} to task '{task.name or task.task_id}'",
        "task_id": task.task_id,
        "employee_id": employee.employee_id,
        "allocation_id": alloc.allocation_id
    }
