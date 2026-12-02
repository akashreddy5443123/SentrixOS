from datetime import date
from typing import List, Optional, Dict
from pydantic import BaseModel

class RecommendRequest(BaseModel):
    required_skills: List[str]
    required_hours: float
    window_start: date
    window_end: date
    project_id: Optional[str] = None
    task_id: Optional[str] = None

class ScoreBreakdown(BaseModel):
    skill_match: float
    avg_proficiency: float
    availability_ratio: float
    performance: float
    overload_penalty: float

class CandidateScore(BaseModel):
    employee_id: str
    name: str
    role: str
    score: float
    available_hours: float
    capacity_hours: float
    breakdown: ScoreBreakdown

class RecommendResponse(BaseModel):
    task_id: Optional[str] = None
    decision_id: Optional[str] = None
    candidates: List[CandidateScore]

class ApproveAllocationRequest(BaseModel):
    task_id: str
    employee_id: str
    allocation_pct: Optional[float] = 100.0
    start_date: Optional[date] = None
    end_date: Optional[date] = None
