from datetime import date
from typing import List, Dict, Optional, Any
from sqlalchemy.orm import Session
from app.models.employee import Employee, EmployeeSkill, LeaveCalendar
from app.models.project import Allocation

MIN_PROFICIENCY = 3.0

DEFAULT_WEIGHTS = {
    "w1": 0.40,  # skill_match
    "w2": 0.20,  # avg_proficiency
    "w3": 0.20,  # availability_ratio
    "w4": 0.15,  # performance_score
    "w5": 0.05   # current_overload_penalty
}

def _committed_hours(db: Session, employee_id: str, start: date, end: date) -> float:
    """
    Internal helper — sums an employee's existing allocation hours (allocation_pct * capacity)
    that overlap the given date window.
    """
    employee = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not employee:
        return 0.0

    capacity = employee.capacity_hours or 40.0
    allocations = db.query(Allocation).filter(Allocation.employee_id == employee_id).all()

    committed = 0.0
    for alloc in allocations:
        # Check window overlap if dates are set
        if alloc.start_date and alloc.end_date:
            if alloc.start_date <= end and alloc.end_date >= start:
                pct = alloc.allocation_pct / 100.0 if alloc.allocation_pct > 1.0 else alloc.allocation_pct
                committed += pct * capacity
        else:
            pct = alloc.allocation_pct / 100.0 if alloc.allocation_pct > 1.0 else alloc.allocation_pct
            committed += pct * capacity

    return float(committed)

def _has_leave_conflict(db: Session, employee_id: str, start: date, end: date) -> bool:
    """
    Internal helper — checks the leave_calendar table for any leave row overlapping the window.
    """
    overlapping_leave = db.query(LeaveCalendar).filter(
        LeaveCalendar.employee_id == employee_id,
        LeaveCalendar.start_date <= end,
        LeaveCalendar.end_date >= start
    ).first()
    return overlapping_leave is not None

def get_eligible_employees(
    db: Session,
    required_skills: List[str],
    required_hours: float,
    window_start: date,
    window_end: date
) -> List[Employee]:
    """
    Stage 1 — hard filter.
    Rejects anyone missing a required skill (below MIN_PROFICIENCY),
    on leave during the window, or without enough available hours.
    """
    all_employees = db.query(Employee).all()
    eligible: List[Employee] = []

    norm_required_skills = [s.strip().lower() for s in required_skills if s.strip()]

    for emp in all_employees:
        # 1. Leave conflict check
        if _has_leave_conflict(db, emp.employee_id, window_start, window_end):
            continue

        # 2. Skill check (must have each required skill at >= MIN_PROFICIENCY)
        emp_skills_map = {
            s.skill.strip().lower(): s.proficiency
            for s in emp.skills
        }
        has_all_skills = True
        for req_skill in norm_required_skills:
            prof = emp_skills_map.get(req_skill, 0.0)
            if prof < MIN_PROFICIENCY:
                has_all_skills = False
                break
        if not has_all_skills:
            continue

        # 3. Availability check
        committed = _committed_hours(db, emp.employee_id, window_start, window_end)
        capacity = emp.capacity_hours or 40.0
        available_hours = capacity - committed
        if available_hours < required_hours:
            continue

        eligible.append(emp)

    return eligible

def score_candidates(
    db: Session,
    candidates: List[Employee],
    required_skills: List[str],
    window_start: date,
    window_end: date,
    weights: Optional[Dict[str, float]] = None
) -> List[Dict[str, Any]]:
    """
    Stage 2 — soft scoring.
    For each eligible candidate, computes skill_match, avg_proficiency, availability_ratio,
    performance, and overload_penalty, combines them into a weighted score, and returns them
    ranked best-first with full breakdown.
    """
    w = DEFAULT_WEIGHTS.copy()
    if weights:
        w.update(weights)

    norm_required_skills = [s.strip().lower() for s in required_skills if s.strip()]
    ranked: List[Dict[str, Any]] = []

    for candidate in candidates:
        emp_skills_map = {
            s.skill.strip().lower(): s.proficiency
            for s in candidate.skills
        }

        # 1. skill_match: proportion of required skills matched
        if norm_required_skills:
            matched_count = sum(1 for rs in norm_required_skills if rs in emp_skills_map)
            skill_match = min(1.0, max(0.0, matched_count / len(norm_required_skills)))
        else:
            skill_match = 1.0

        # 2. avg_proficiency: normalized to 0..1 (based on 5.0 max)
        if norm_required_skills:
            prof_values = [emp_skills_map.get(rs, 0.0) for rs in norm_required_skills]
            avg_prof = (sum(prof_values) / len(prof_values)) / 5.0
            avg_prof = min(1.0, max(0.0, avg_prof))
        else:
            avg_prof = 0.8

        # 3. availability_ratio & overload_penalty
        capacity = candidate.capacity_hours or 40.0
        committed = _committed_hours(db, candidate.employee_id, window_start, window_end)
        available_hours = max(0.0, capacity - committed)
        availability_ratio = min(1.0, max(0.0, available_hours / capacity)) if capacity > 0 else 0.0

        # Overload penalty increases if committed hours exceed 75% of capacity
        committed_ratio = committed / capacity if capacity > 0 else 0.0
        if committed_ratio > 0.75:
            overload_penalty = min(1.0, (committed_ratio - 0.75) * 4.0)
        else:
            overload_penalty = 0.0

        # 4. performance: normalized to 0..1 (based on 5.0 scale)
        perf_score = candidate.performance_score or 4.0
        performance = min(1.0, max(0.0, perf_score / 5.0))

        # Combined weighted score
        score = (
            (w["w1"] * skill_match)
            + (w["w2"] * avg_prof)
            + (w["w3"] * availability_ratio)
            + (w["w4"] * performance)
            - (w["w5"] * overload_penalty)
        )
        normalized_score = round(max(0.0, min(1.0, score)), 4)

        ranked.append({
            "employee_id": candidate.employee_id,
            "name": candidate.name,
            "role": candidate.role,
            "score": normalized_score,
            "available_hours": round(available_hours, 1),
            "capacity_hours": round(capacity, 1),
            "breakdown": {
                "skill_match": round(skill_match, 3),
                "avg_proficiency": round(avg_prof, 3),
                "availability_ratio": round(availability_ratio, 3),
                "performance": round(performance, 3),
                "overload_penalty": round(overload_penalty, 3)
            }
        })

    # Sort descending by score
    ranked.sort(key=lambda x: x["score"], reverse=True)
    return ranked

def recommend_for_task(
    db: Session,
    required_skills: List[str],
    required_hours: float,
    window_start: date,
    window_end: date
) -> List[Dict[str, Any]]:
    """
    Convenience wrapper — runs Stage 1 then Stage 2 in sequence.
    This is what the /allocation/recommend endpoint calls.
    """
    eligible = get_eligible_employees(db, required_skills, required_hours, window_start, window_end)
    ranked = score_candidates(db, eligible, required_skills, window_start, window_end)
    return ranked
