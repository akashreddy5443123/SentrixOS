from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.project import Project, Task
from app.models.user import User
from app.schemas.project import (
    ProjectCreate,
    ProjectResponse,
    TaskCreate,
    TaskResponse
)
from app.auth.security import get_current_user
from app.auth.permissions import require_role
from app.services.task_engine import get_today_tasks_for_employee

router = APIRouter(tags=["Projects & Tasks"])

# --- Projects ---

@router.get("/projects", response_model=List[ProjectResponse])
def list_projects(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Returns all projects.
    """
    return db.query(Project).all()

@router.post("/projects", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Creates a new project. Manager/founder only.
    """
    existing = db.query(Project).filter(Project.project_id == payload.project_id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Project with ID '{payload.project_id}' already exists"
        )

    project = Project(
        project_id=payload.project_id,
        name=payload.name,
        status=payload.status or "in_progress",
        start_date=payload.start_date,
        deadline=payload.deadline,
        client_id=payload.client_id
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return project

@router.get("/projects/{project_id}", response_model=ProjectResponse)
def get_project(
    project_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Single project lookup, 404s if not found.
    """
    proj = db.query(Project).filter(Project.project_id == project_id).first()
    if not proj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Project '{project_id}' not found"
        )
    return proj

# --- Tasks ---

@router.post("/tasks", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(
    payload: TaskCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Creates a Task under a project. Manager/founder only.
    """
    project = db.query(Project).filter(Project.project_id == payload.project_id).first()
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Project '{payload.project_id}' not found"
        )

    existing = db.query(Task).filter(Task.task_id == payload.task_id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Task with ID '{payload.task_id}' already exists"
        )

    task = Task(
        task_id=payload.task_id,
        project_id=payload.project_id,
        name=payload.name,
        required_skills=payload.required_skills,
        required_hours=payload.required_hours,
        priority=payload.priority or "Medium",
        deadline=payload.deadline,
        blocked_by=payload.blocked_by or []
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task

@router.get("/tasks", response_model=List[TaskResponse])
def list_tasks(
    employee_id: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    With employee_id: calls get_today_tasks_for_employee().
    Without it: returns every task (manager's full backlog view).
    """
    if employee_id:
        return get_today_tasks_for_employee(db, employee_id)
    return db.query(Task).all()

@router.put("/tasks/{task_id}/complete", response_model=TaskResponse)
def complete_task(
    task_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Marks a task 'done' — this is what get_unblocked_tasks() checks against for dependent tasks.
    """
    task = db.query(Task).filter(Task.task_id == task_id).first()
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task '{task_id}' not found"
        )

    task.status = "done"
    db.commit()
    db.refresh(task)
    return task
