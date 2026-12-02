from datetime import date
from typing import List, Optional
from pydantic import BaseModel

class SkillCreate(BaseModel):
    skill: str
    proficiency: float = 3.0
    years_exp: float = 1.0

class SkillResponse(BaseModel):
    skill: str
    proficiency: float
    years_exp: float

    class Config:
        from_attributes = True

class LeaveCreate(BaseModel):
    start_date: date
    end_date: date
    type: Optional[str] = "Annual"

class LeaveResponse(BaseModel):
    leave_id: int
    employee_id: str
    start_date: date
    end_date: date
    type: str

    class Config:
        from_attributes = True

class EmployeeCreate(BaseModel):
    employee_id: str
    name: str
    role: str
    capacity_hours: Optional[float] = 40.0
    performance_score: Optional[float] = 4.5
    attrition_risk: Optional[str] = "low"
    skills: Optional[List[SkillCreate]] = []

class EmployeeResponse(BaseModel):
    employee_id: str
    name: str
    role: str
    capacity_hours: float
    performance_score: float
    attrition_risk: str
    stars: int = 0
    monthly_points: int = 0
    skills: List[SkillResponse] = []
    leaves: List[LeaveResponse] = []

    class Config:
        from_attributes = True
