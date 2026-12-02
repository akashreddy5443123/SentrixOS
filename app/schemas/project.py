from datetime import date
from typing import List, Optional
from pydantic import BaseModel

class ProjectCreate(BaseModel):
    project_id: str
    name: str
    status: Optional[str] = "in_progress"
    start_date: Optional[date] = None
    deadline: Optional[date] = None
    client_id: Optional[str] = None

class ProjectResponse(BaseModel):
    project_id: str
    name: str
    status: str
    start_date: Optional[date]
    deadline: Optional[date]
    client_id: Optional[str]

    class Config:
        from_attributes = True

class TaskCreate(BaseModel):
    task_id: str
    project_id: str
    name: Optional[str] = None
    required_skills: List[str] = []
    required_hours: float = 16.0
    priority: Optional[str] = "Medium"
    deadline: Optional[date] = None
    blocked_by: Optional[List[str]] = []

class TaskResponse(BaseModel):
    task_id: str
    project_id: str
    name: Optional[str]
    required_skills: List[str]
    required_hours: float
    assigned_employee_id: Optional[str]
    status: str
    priority: str
    deadline: Optional[date]
    blocked_by: List[str]

    class Config:
        from_attributes = True
