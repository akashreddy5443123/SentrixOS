from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.employee import Employee, EmployeeSkill, LeaveCalendar
from app.models.user import User
from app.schemas.employee import (
    EmployeeCreate,
    EmployeeResponse,
    LeaveCreate,
    LeaveResponse
)
from app.auth.security import get_current_user
from app.auth.permissions import require_role

router = APIRouter(prefix="/employees", tags=["Employees"])

@router.get("", response_model=List[EmployeeResponse])
def list_employees(
    skill: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Returns all employees, including their nested skills and leave schedule.
    """
    query = db.query(Employee)
    if skill:
        norm_skill = skill.strip().lower()
        query = query.join(Employee.skills).filter(
            EmployeeSkill.skill.ilike(f"%{norm_skill}%")
        )
    return query.all()

@router.post("", response_model=EmployeeResponse, status_code=status.HTTP_201_CREATED)
def create_employee(
    payload: EmployeeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Creates an Employee plus any nested skills[] in one call.
    Enforces manager or founder role.
    """
    existing = db.query(Employee).filter(Employee.employee_id == payload.employee_id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Employee with ID '{payload.employee_id}' already exists"
        )

    employee = Employee(
        employee_id=payload.employee_id,
        name=payload.name,
        role=payload.role,
        capacity_hours=payload.capacity_hours,
        performance_score=payload.performance_score,
        attrition_risk=payload.attrition_risk or "low"
    )
    db.add(employee)
    db.flush()

    if payload.skills:
        for sk in payload.skills:
            emp_skill = EmployeeSkill(
                employee_id=employee.employee_id,
                skill=sk.skill.strip(),
                proficiency=sk.proficiency,
                years_exp=sk.years_exp
            )
            db.add(emp_skill)

    db.commit()
    db.refresh(employee)
    return employee

@router.get("/{employee_id}", response_model=EmployeeResponse)
def get_employee(
    employee_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Single employee lookup, 404s if not found.
    """
    emp = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not emp:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee '{employee_id}' not found"
        )
    return emp

@router.post("/{employee_id}/leave", response_model=LeaveResponse, status_code=status.HTTP_201_CREATED)
def request_leave(
    employee_id: str,
    payload: LeaveCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Adds a row to leave_calendar — checked by the allocation engine's Stage 1 hard filter.
    """
    emp = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not emp:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee '{employee_id}' not found"
        )

    if payload.start_date > payload.end_date:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Leave start_date cannot be after end_date"
        )

    leave_record = LeaveCalendar(
        employee_id=employee_id,
        start_date=payload.start_date,
        end_date=payload.end_date,
        type=payload.type or "Annual"
    )
    db.add(leave_record)
    db.commit()
    db.refresh(leave_record)
    return leave_record

@router.delete("/{employee_id}", status_code=status.HTTP_200_OK)
def delete_employee(
    employee_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    emp = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not emp:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee '{employee_id}' not found"
        )
    db.query(EmployeeSkill).filter(EmployeeSkill.employee_id == employee_id).delete()
    db.query(LeaveCalendar).filter(LeaveCalendar.employee_id == employee_id).delete()
    db.delete(emp)
    db.commit()
    return {"success": True, "message": f"Employee {employee_id} removed"}
