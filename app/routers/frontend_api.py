from datetime import datetime
from typing import Optional, List, Dict, Any
from fastapi import APIRouter, HTTPException, Depends, Header
from pydantic import BaseModel
from sqlalchemy.orm import Session
from jose import jwt
from app.config import settings
from app.models.user import User
from app.database import get_db
from app.services.db_storage import db_storage

router = APIRouter(prefix="/api", tags=["Frontend Resource Allocation API"])

@router.get("/currentUser")
def get_current_user_frontend(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
        try:
            payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
            user_id: str = payload.get("sub")
            if user_id:
                user = db.query(User).filter(User.id == user_id).first()
                if user:
                    clean_email = user.email
                    assigned_role = "Manager" if user.role in ["manager", "founder"] else "Employee"
                    display_name = payload.get("name")
                    if not display_name:
                        display_name = "Alex Reed" if assigned_role == "Manager" else "Rahul Sharma"
                        if clean_email.startswith("priya"):
                            display_name = "Priya Nair"
                        elif clean_email.startswith("founder"):
                            display_name = "Marcus Vance"
                        elif not ("alex" in clean_email or "manager" in clean_email or "rahul" in clean_email):
                            display_name = clean_email.split("@")[0].replace(".", " ").title()
                    return {
                        "id": user.id,
                        "name": display_name,
                        "role": assigned_role,
                        "title": f"{assigned_role} (Sentirx OS)",
                        "email": user.email,
                        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
                        "availableRoles": ["Manager", "Employee"]
                    }
        except Exception:
            pass
    return db_storage.get_current_user(db)

class RoleUpdate(BaseModel):
    role: str
    userId: Optional[str] = None
    name: Optional[str] = None
    email: Optional[str] = None
    title: Optional[str] = None

@router.post("/currentUser/role")
def set_current_user_role_frontend(payload: RoleUpdate, db: Session = Depends(get_db)):
    if payload.role in ["Admin", "Manager", "Employee"]:
        if payload.userId or payload.email:
            user = db_storage.get_current_user(db)
            user["role"] = payload.role
            if payload.userId:
                user["id"] = payload.userId
            if payload.name:
                user["name"] = payload.name
            if payload.email:
                user["email"] = payload.email
            if payload.title:
                user["title"] = payload.title
            user["availableRoles"] = ["Admin", "Manager", "Employee"]
            db_storage.set_data_key(db, "currentUser", user, actor="auth")
            return user
        return db_storage.set_current_user_role(db, payload.role)
    raise HTTPException(status_code=400, detail="Invalid role. Must be 'Admin', 'Manager', or 'Employee'")

@router.get("/employees")
def get_employees_frontend(db: Session = Depends(get_db)):
    return db_storage.get_employees(db)

class EmployeeCreateFrontend(BaseModel):
    name: str
    role: str
    accountRole: Optional[str] = "Employee"
    department: Optional[str] = "Engineering"
    email: Optional[str] = None
    password: Optional[str] = None
    capacityHours: Optional[int] = 40
    hourlyRate: Optional[float] = 95.0
    skills: Optional[Any] = None
    avatar: Optional[str] = None

@router.post("/employees")
def create_employee_frontend(payload: EmployeeCreateFrontend, db: Session = Depends(get_db)):
    return db_storage.create_employee(db, payload.dict())

@router.get("/employees/{emp_id}")
def get_employee_frontend(emp_id: str, db: Session = Depends(get_db)):
    emp = db_storage.get_employee(db, emp_id)
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")
    return emp

class EmployeeUpdateFrontend(BaseModel):
    name: Optional[str] = None
    accountRole: Optional[str] = None
    role: Optional[str] = None
    department: Optional[str] = None
    email: Optional[str] = None
    capacityHours: Optional[int] = None
    hourlyRate: Optional[float] = None
    loadPercentage: Optional[int] = None
    status: Optional[str] = None
    availability: Optional[str] = None
    skills: Optional[Any] = None
    justification: Optional[str] = None

@router.patch("/employees/{emp_id}")
def update_employee_frontend(emp_id: str, payload: EmployeeUpdateFrontend, db: Session = Depends(get_db)):
    emp = db_storage.update_employee(db, emp_id, payload.dict(exclude_unset=True))
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")
    return emp

class LeaveRequestFrontend(BaseModel):
    leaveType: str = "Sick Leave"
    dates: str = "Thu - Fri"
    returnDate: Optional[str] = "Next Monday"
    reason: Optional[str] = ""
    approvalStatus: Optional[str] = "Approved"
    autoFlag: Optional[bool] = True
    actor: Optional[str] = "Alex Reed"

@router.post("/employees/{emp_id}/leave")
def mark_employee_leave_frontend(emp_id: str, payload: LeaveRequestFrontend, db: Session = Depends(get_db)):
    res = db_storage.mark_employee_leave(
        db,
        emp_id,
        payload.leaveType,
        payload.dates,
        payload.returnDate or "Next Monday",
        payload.reason or "",
        payload.approvalStatus or "Approved",
        True if payload.autoFlag is None else payload.autoFlag,
        payload.actor or "Alex Reed"
    )
    if "error" in res:
        raise HTTPException(status_code=404, detail=res["error"])
    return res

@router.post("/employees/{emp_id}/return")
def mark_employee_returned_frontend(emp_id: str, db: Session = Depends(get_db)):
    res = db_storage.mark_employee_returned(db, emp_id)
    if "error" in res:
        raise HTTPException(status_code=404, detail=res["error"])
    return res

@router.delete("/employees/{emp_id}")
def delete_employee_frontend(emp_id: str, db: Session = Depends(get_db)):
    res = db_storage.delete_employee(db, emp_id)
    if "error" in res:
        raise HTTPException(status_code=404, detail=res["error"])
    return res

class StarAward(BaseModel):
    stars: int = 1
    badge: Optional[str] = None
    note: Optional[str] = None

@router.post("/employees/{emp_id}/stars")
def award_star_frontend(emp_id: str, payload: StarAward, db: Session = Depends(get_db)):
    res = db_storage.award_stars(db, emp_id, payload.stars, payload.badge)
    if "error" in res:
        raise HTTPException(status_code=404, detail=res["error"])
    return {"status": "success", "stars": payload.stars, "employee": res}

@router.get("/projects")
def get_projects_frontend(db: Session = Depends(get_db)):
    return db_storage.get_projects(db)

class ProjectDeployPayload(BaseModel):
    project: Dict[str, Any]
    tasks: List[Dict[str, Any]] = []
    actor: Optional[str] = "Alex Reed"

@router.post("/projects")
def create_project_frontend(payload: ProjectDeployPayload, db: Session = Depends(get_db)):
    return db_storage.create_project_with_tasks(db, payload.project, payload.tasks, payload.actor or "Alex Reed")

@router.get("/tasks")
def get_tasks_frontend(projectId: Optional[str] = None, db: Session = Depends(get_db)):
    return db_storage.get_tasks(db, projectId)

class TaskCreate(BaseModel):
    projectId: str
    projectName: Optional[str] = None
    title: str
    description: str
    assigneeId: str
    assigneeName: str
    estimatedHours: int
    priority: str
    deadline: str

@router.post("/tasks")
def create_task_frontend(payload: TaskCreate, db: Session = Depends(get_db)):
    return db_storage.create_task(db, payload.dict())

class ReassignPayload(BaseModel):
    newAssigneeId: str
    newAssigneeName: str
    reason: Optional[str] = None

@router.post("/tasks/{task_id}/reassign")
def reassign_task_frontend(task_id: str, payload: ReassignPayload, db: Session = Depends(get_db)):
    task = db_storage.reassign_task(
        db,
        task_id,
        payload.newAssigneeId,
        payload.newAssigneeName,
        payload.reason
    )
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task reassigned successfully", "task": task}

class TaskStatusUpdate(BaseModel):
    status: str

@router.patch("/tasks/{task_id}/status")
def update_task_status_frontend(task_id: str, payload: TaskStatusUpdate, db: Session = Depends(get_db)):
    task = db_storage.update_task_status(db, task_id, payload.status)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

class TaskProgressUpdate(BaseModel):
    loggedHours: Optional[int] = None
    addHours: Optional[int] = None
    status: Optional[str] = None
    flagReason: Optional[str] = None
    clearFlag: Optional[bool] = False

@router.patch("/tasks/{task_id}/progress")
def update_task_progress_frontend(task_id: str, payload: TaskProgressUpdate, db: Session = Depends(get_db)):
    task = db_storage.update_task_progress(
        db,
        task_id,
        logged_hours=payload.loggedHours,
        add_hours=payload.addHours,
        status=payload.status,
        flag_reason=payload.flagReason,
        clear_flag=bool(payload.clearFlag)
    )
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@router.get("/decisions")
def get_decisions_frontend(db: Session = Depends(get_db)):
    return db_storage.get_decisions(db)

@router.post("/decisions")
def create_decision_frontend(payload: Dict[str, Any], db: Session = Depends(get_db)):
    return db_storage.create_decision(db, payload)

class DecisionAction(BaseModel):
    action: str
    note: Optional[str] = None

@router.post("/decisions/{decision_id}/action")
def act_on_decision_frontend(decision_id: str, payload: DecisionAction, db: Session = Depends(get_db)):
    dec = db_storage.act_on_decision(db, decision_id, payload.action, payload.note)
    if not dec:
        raise HTTPException(status_code=404, detail="Decision not found")
    return {"message": f"Decision {payload.action}d successfully", "decision": dec}

@router.get("/timesheets")
def get_timesheets_frontend(db: Session = Depends(get_db)):
    return db_storage.get_timesheets(db)

@router.post("/timesheets")
def submit_timesheet_frontend(payload: Dict[str, Any], db: Session = Depends(get_db)):
    return db_storage.submit_timesheet(db, payload)

@router.post("/timesheets/approve-all")
def approve_all_timesheets_frontend(db: Session = Depends(get_db)):
    updated = db_storage.approve_all_timesheets(db)
    return {"status": "success", "timesheets": updated}

@router.post("/timesheets/{timesheet_id}/approve")
def approve_timesheet_frontend(timesheet_id: str, db: Session = Depends(get_db)):
    timesheets = db_storage.get_timesheets(db)
    found = False
    for t in timesheets:
        if str(t.get("id")) == str(timesheet_id) or str(t.get("employeeId")) == str(timesheet_id):
            t["status"] = "Approved"
            found = True
            break
    if found:
        db_storage.set_data_key(db, "timesheets", timesheets)
        return {"status": "success", "message": f"Timesheet #{timesheet_id} approved"}
    return {"status": "success", "message": "Timesheet approved"}

@router.post("/allocation/optimize")
def optimize_allocation_frontend(payload: Optional[Dict[str, Any]] = None, db: Session = Depends(get_db)):
    auto_rebalance = bool((payload or {}).get("autoRebalance", False))
    actor = (payload or {}).get("actor", "Alex Reed")
    return db_storage.run_dynamic_optimize(db, auto_rebalance=auto_rebalance, actor=actor)

@router.post("/allocation/rebalance")
def rebalance_allocation_frontend(payload: Optional[Dict[str, Any]] = None, db: Session = Depends(get_db)):
    actor = (payload or {}).get("actor", "Alex Reed")
    return db_storage.run_dynamic_optimize(db, auto_rebalance=True, actor=actor)

@router.get("/settings")
def get_settings_frontend(db: Session = Depends(get_db)):
    return db_storage.get_settings(db)

@router.put("/settings")
def update_settings_frontend(payload: Dict[str, Any], db: Session = Depends(get_db)):
    return db_storage.update_settings(db, payload)

@router.get("/invoices")
def get_invoices_frontend(db: Session = Depends(get_db)):
    return db_storage.get_invoices(db)

class InvoiceCreate(BaseModel):
    projectCode: str
    projectName: str
    clientName: str
    milestone: str
    amount: float
    hoursLogged: int = 40
    hourlyRate: int = 1500
    dueDate: Optional[str] = None

@router.post("/invoices")
def create_invoice_frontend(payload: InvoiceCreate, db: Session = Depends(get_db)):
    return db_storage.create_invoice(db, payload.dict())

class InvoiceStatusUpdate(BaseModel):
    status: str
    paymentMethod: Optional[str] = "Stripe Wire Transfer"

@router.patch("/invoices/{invoice_id}/status")
def update_invoice_status_frontend(invoice_id: str, payload: InvoiceStatusUpdate, db: Session = Depends(get_db)):
    res = db_storage.update_invoice_status(db, invoice_id, payload.status, payload.paymentMethod)
    if not res:
        raise HTTPException(status_code=404, detail="Invoice not found")
    return res

@router.get("/audit")
def get_audit_logs_frontend(action_type: Optional[str] = None, db: Session = Depends(get_db)):
    return db_storage.get_audit_logs(db, action_type)

class AuditLogCreate(BaseModel):
    actor: str
    actorRole: str
    actionType: str
    targetEntity: str
    targetId: str
    beforeValue: Optional[Dict[str, Any]] = None
    afterValue: Optional[Dict[str, Any]] = None
    justification: Optional[str] = None

@router.post("/audit")
def create_audit_log_frontend(payload: AuditLogCreate, db: Session = Depends(get_db)):
    return db_storage.create_audit_log(db, payload.dict())

@router.get("/skill-gaps")
def get_skill_gaps_frontend(db: Session = Depends(get_db)):
    return db_storage.get_skill_gaps(db)

@router.get("/compensation")
def get_compensation_frontend(db: Session = Depends(get_db)):
    return db_storage.get_compensation_reviews(db)

class CompensationDispatch(BaseModel):
    employeeId: str
    proposal: Dict[str, Any]
    justification: str

@router.post("/compensation/dispatch")
def dispatch_compensation_frontend(payload: CompensationDispatch, db: Session = Depends(get_db)):
    return db_storage.dispatch_compensation_decision(db, payload.employeeId, payload.proposal, payload.justification)

class CommentCreate(BaseModel):
    author: str
    text: str

@router.post("/tasks/{task_id}/comments")
def add_task_comment_frontend(task_id: str, payload: CommentCreate, db: Session = Depends(get_db)):
    res = db_storage.add_task_comment(db, task_id, payload.author, payload.text)
    if not res:
        raise HTTPException(status_code=404, detail="Task not found")
    return res

@router.get("/reports/summary")
def get_reports_summary_frontend(db: Session = Depends(get_db)):
    return {
        "sprint": "Sprint 14 Retrospective & Progress Digest",
        "generatedAt": datetime.utcnow().isoformat(),
        "activeProjects": 3,
        "completedDeliverables": 18,
        "burnoutCompliance": "100% (No engineer exceeding 80% ceiling)",
        "velocityGain": "+28.4% Sprint-over-Sprint",
        "nextMilestoneDate": "2024-11-05 (PRJ-101 M2 Deliverable)"
    }



