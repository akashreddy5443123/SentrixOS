from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.project import Task

PRIORITY_ORDER = {"high": 1, "medium": 2, "low": 3}

def get_unblocked_tasks(db: Session, project_id: str) -> List[Task]:
    """
    Returns a project's tasks that are still `todo` and whose `blocked_by` dependencies
    are all `done`, sorted by priority then deadline.
    """
    tasks = db.query(Task).filter(
        Task.project_id == project_id,
        Task.status == "todo"
    ).all()

    unblocked: List[Task] = []
    for task in tasks:
        blocked_ids = task.blocked_by or []
        if not blocked_ids:
            unblocked.append(task)
            continue

        # Check if all prerequisite tasks are 'done'
        prereqs = db.query(Task).filter(Task.task_id.in_(blocked_ids)).all()
        all_done = all(p.status == "done" for p in prereqs)
        if all_done and len(prereqs) == len(blocked_ids):
            unblocked.append(task)

    # Sort by priority then deadline
    def sort_key(t: Task):
        p_val = PRIORITY_ORDER.get((t.priority or "").lower(), 99)
        d_val = t.deadline.isoformat() if t.deadline else "9999-12-31"
        return (p_val, d_val)

    unblocked.sort(key=sort_key)
    return unblocked

def get_today_tasks_for_employee(db: Session, employee_id: str, limit: int = 3) -> List[Task]:
    """
    The simple version of the daily task push — an employee's highest-priority incomplete tasks.
    Called by GET /tasks?employee_id=.
    """
    tasks = db.query(Task).filter(
        Task.assigned_employee_id == employee_id,
        Task.status != "done"
    ).all()

    def sort_key(t: Task):
        p_val = PRIORITY_ORDER.get((t.priority or "").lower(), 99)
        d_val = t.deadline.isoformat() if t.deadline else "9999-12-31"
        return (p_val, d_val)

    tasks.sort(key=sort_key)
    return tasks[:limit]
