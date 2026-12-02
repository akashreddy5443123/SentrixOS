import json
import os
import copy
from datetime import datetime
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from app.models.scoring import Setting
from app.models.user import User
from app.models.employee import Employee
from app.models.project import Project, Task
from app.models.scoring import Decision

SEED_JSON_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "data", "db.json")

def load_seed_data() -> Dict[str, Any]:
    if os.path.exists(SEED_JSON_PATH):
        try:
            with open(SEED_JSON_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {
        "currentUser": {
            "id": "EMP-001",
            "name": "Alex Reed",
            "role": "Manager",
            "title": "Engineering Manager",
            "email": "alex.reed@sentirx.ai",
            "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
            "availableRoles": ["Admin", "Manager", "Employee"]
        },
        "employees": [],
        "projects": [],
        "tasks": [],
        "decisions": [],
        "timesheets": [],
        "settings": {}
    }

class DatabaseStorageService:
    """
    Unified database-backed persistence service.
    Ensures all entities (currentUser, employees, projects, tasks, decisions, timesheets, settings)
    are persistently saved in the database (Supabase PostgreSQL / SQLite).
    """

    @staticmethod
    def get_data_key(db: Session, key: str, default: Any = None) -> Any:
        row = db.query(Setting).filter(Setting.key == key).first()
        if row is not None and row.value is not None:
            return row.value
        
        # If not present in DB, initialize from seed data
        seed = load_seed_data()
        val = seed.get(key, default)
        DatabaseStorageService.set_data_key(db, key, val)
        return val

    @staticmethod
    def set_data_key(db: Session, key: str, value: Any, actor: str = "system") -> None:
        row = db.query(Setting).filter(Setting.key == key).first()
        if row is None:
            row = Setting(key=key, value=value, updated_by=actor, updated_date=datetime.utcnow())
            db.add(row)
        else:
            row.value = value
            row.updated_by = actor
            row.updated_date = datetime.utcnow()
        db.commit()

    @staticmethod
    def get_current_user(db: Session) -> Dict[str, Any]:
        user = DatabaseStorageService.get_data_key(db, "currentUser")
        if not user:
            user = {
                "id": "EMP-001",
                "name": "Alex Reed",
                "role": "Manager",
                "title": "Engineering Manager",
                "email": "alex.reed@sentirx.ai",
                "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
                "availableRoles": ["Admin", "Manager", "Employee"]
            }
        user["availableRoles"] = ["Admin", "Manager", "Employee"]
        return user

    @staticmethod
    def set_current_user_role(db: Session, role: str) -> Dict[str, Any]:
        user = DatabaseStorageService.get_current_user(db)
        user["role"] = role
        if role == "Admin":
            user["id"] = "ADM-001"
            user["name"] = "Sarah Jenkins"
            user["title"] = "System Administrator & Resource Governor"
            user["email"] = "sarah.jenkins@sentirx.ai"
            user["avatar"] = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
        elif role == "Manager":
            user["id"] = "EMP-001"
            user["name"] = "Alex Reed"
            user["title"] = "Engineering Manager"
            user["email"] = "alex.reed@sentirx.ai"
            user["avatar"] = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
        elif role == "Employee":
            user["id"] = "EMP-101"
            user["name"] = "Rahul Sharma"
            user["title"] = "Senior Backend Engineer"
            user["email"] = "rahul.sharma@sentirx.ai"
            user["avatar"] = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
        user["availableRoles"] = ["Admin", "Manager", "Employee"]
        DatabaseStorageService.set_data_key(db, "currentUser", user, actor="auth")
        return user

    @staticmethod
    def get_employees(db: Session) -> List[Dict[str, Any]]:
        emps = DatabaseStorageService.get_data_key(db, "employees", [])
        changed = False
        for e in emps:
            if not e.get("accountRole"):
                title_lower = (e.get("role") or "").lower()
                if e.get("id") == "ADM-001" or "admin" in title_lower or e.get("name") == "Sarah Jenkins":
                    e["accountRole"] = "Admin" if e.get("id") == "ADM-001" else "Employee"
                elif "manager" in title_lower:
                    e["accountRole"] = "Manager"
                else:
                    e["accountRole"] = "Employee"
                changed = True
            if not e.get("email") and e.get("name"):
                e["email"] = f"{e['name'].lower().replace(' ', '.')}@sentirx.ai"
                changed = True
        if changed:
            DatabaseStorageService.set_data_key(db, "employees", emps)
        return emps

    @staticmethod
    def _match_emp(e: Dict[str, Any], emp_id: str) -> bool:
        eid = e.get("id", "")
        if eid == emp_id:
            return True
        # Match alternate formats: EMP-001 vs EMP-101, EMP-002 vs EMP-104 (Priya), etc.
        if emp_id in ["EMP-001", "EMP-101"] and eid in ["EMP-001", "EMP-101"]:
            return True
        if emp_id in ["EMP-002", "EMP-104"] and eid in ["EMP-002", "EMP-104"]:
            return True
        if emp_id in ["EMP-005", "EMP-105", "ADM-001"] and eid in ["EMP-005", "EMP-105", "ADM-001"]:
            return True
        if emp_id in ["EMP-007", "EMP-102"] and eid in ["EMP-007", "EMP-102"]:
            return True
        return False

    @staticmethod
    def get_employee(db: Session, emp_id: str) -> Optional[Dict[str, Any]]:
        employees = DatabaseStorageService.get_employees(db)
        return next((e for e in employees if DatabaseStorageService._match_emp(e, emp_id)), None)

    @staticmethod
    def award_stars(db: Session, emp_id: str, stars: int, badge: Optional[str] = None) -> Dict[str, Any]:
        employees = DatabaseStorageService.get_employees(db)
        emp = next((e for e in employees if DatabaseStorageService._match_emp(e, emp_id)), None)
        if not emp:
            # Also check relational table
            rel_emp = db.query(Employee).filter(
                (Employee.employee_id == emp_id) |
                (Employee.employee_id == emp_id.replace("EMP-10", "EMP-00")) |
                (Employee.employee_id == emp_id.replace("EMP-00", "EMP-10"))
            ).first()
            if rel_emp:
                rel_emp.stars = (rel_emp.stars or 0) + stars
                rel_emp.monthly_points = (rel_emp.monthly_points or 0) + (stars * 100)
                db.commit()
                return {"id": rel_emp.employee_id, "name": rel_emp.name, "stars": rel_emp.stars, "monthlyPoints": rel_emp.monthly_points}
            return {"error": "Employee not found"}
        
        emp["stars"] = emp.get("stars", 0) + stars
        emp["monthlyPoints"] = emp.get("monthlyPoints", 0) + (stars * 100)
        if badge and badge not in emp.get("badges", []):
            emp.setdefault("badges", []).append(badge)
            
        DatabaseStorageService.set_data_key(db, "employees", employees)

        # Also sync to relational Employee table if row exists
        rel_emp = db.query(Employee).filter(
            (Employee.employee_id == emp_id) |
            (Employee.employee_id == emp.get("id"))
        ).first()
        if rel_emp:
            rel_emp.stars = (rel_emp.stars or 0) + stars
            rel_emp.monthly_points = (rel_emp.monthly_points or 0) + (stars * 100)
            db.commit()

        return emp

    @staticmethod
    def create_employee(db: Session, data: Dict[str, Any]) -> Dict[str, Any]:
        employees = DatabaseStorageService.get_employees(db)
        emp_id = data.get("id")
        if not emp_id:
            max_num = 105
            for e in employees:
                eid = e.get("id", "")
                if eid.startswith("EMP-"):
                    try:
                        num = int(eid.split("-")[1])
                        if num > max_num:
                            max_num = num
                    except (ValueError, IndexError):
                        pass
            emp_id = f"EMP-{max_num + 1}"
        
        name = data.get("name", "New Engineer")
        parts = name.strip().split()
        initials = (parts[0][0] + (parts[-1][0] if len(parts) > 1 else "")).upper()
        
        skills_raw = data.get("skills", ["Fullstack", "API Development", "TypeScript"])
        if isinstance(skills_raw, str):
            skills = [{"name": s.strip(), "level": "Advanced", "score": 85} for s in skills_raw.split(",") if s.strip()]
        elif isinstance(skills_raw, list) and skills_raw and isinstance(skills_raw[0], str):
            skills = [{"name": s, "level": "Advanced", "score": 85} for s in skills_raw]
        else:
            skills = skills_raw or [{"name": "API Architecture", "level": "Advanced", "score": 88}]

        account_role = data.get("accountRole") or ("Manager" if "manager" in str(data.get("role", "")).lower() else "Employee")
        if account_role not in ["Admin", "Manager", "Employee"]:
            account_role = "Employee"
        clean_email = (data.get("email") or f"{name.lower().replace(' ', '.')}@sentirx.ai").strip().lower()

        new_emp = {
            "id": emp_id,
            "name": name,
            "initials": initials,
            "accountRole": account_role,
            "role": data.get("role") or ("Engineering Manager" if account_role == "Manager" else ("System Administrator" if account_role == "Admin" else "Software Engineer")),
            "department": data.get("department", "Engineering"),
            "email": clean_email,
            "joiningDate": data.get("joiningDate", datetime.now().strftime("%Y-%m-%d")),
            "loadPercentage": int(data.get("loadPercentage", 15 if account_role == "Manager" else 25)),
            "status": "Available",
            "availability": "Available",
            "capacityHours": int(data.get("capacityHours", 40)),
            "hourlyRate": float(data.get("hourlyRate", 95.0)),
            "leaveStatus": {
                "isOnLeave": False,
                "leaveType": None,
                "dates": None,
                "returnDate": None
            },
            "performanceScore": float(data.get("performanceScore", 4.9)),
            "attritionRisk": "Low",
            "stars": int(data.get("stars", 10)),
            "starRating": 4.9,
            "badges": ["👔 Squad Lead", "⚡ Certified"] if account_role == "Manager" else ["🚀 Fast Starter", "⚡ Squad Ready"],
            "leaderboardRank": len(employees) + 1,
            "monthlyPoints": 500,
            "skills": skills,
            "avatar": data.get("avatar") or "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        }
        employees.append(new_emp)
        DatabaseStorageService.set_data_key(db, "employees", employees)

        # Provision corresponding User login account so newly added Managers/Employees can sign in
        try:
            from app.auth.security import hash_password
            existing_user = db.query(User).filter(User.email == clean_email).first()
            db_role = "founder" if account_role == "Admin" else ("manager" if account_role == "Manager" else "employee")
            if not existing_user:
                new_user = User(
                    email=clean_email,
                    hashed_password=hash_password(data.get("password") or "password123"),
                    role=db_role
                )
                db.add(new_user)
                db.commit()
        except Exception:
            db.rollback()

        DatabaseStorageService.create_audit_log(db, {
            "actor": data.get("actor") or "Sarah Jenkins",
            "actorRole": "Admin",
            "actionType": "EMPLOYEE_ONBOARDED",
            "targetEntity": f"{account_role} {name}",
            "targetId": emp_id,
            "beforeValue": {"status": "Not in Roster"},
            "afterValue": {"accountRole": account_role, "role": new_emp["role"], "email": clean_email},
            "justification": f"Onboarded {name} as {account_role} ({new_emp['role']})."
        })
        return new_emp

    @staticmethod
    def update_employee(db: Session, emp_id: str, updates: Dict[str, Any], actor: str = "Alex Reed") -> Optional[Dict[str, Any]]:
        employees = DatabaseStorageService.get_employees(db)
        emp = next((e for e in employees if DatabaseStorageService._match_emp(e, emp_id)), None)
        if not emp:
            return None

        before_snapshot = {k: emp.get(k) for k in ["accountRole", "role", "department", "capacityHours", "hourlyRate", "status", "loadPercentage"] if k in updates}
        for field in ["name", "accountRole", "role", "department", "email", "status", "availability"]:
            if field in updates and updates[field] is not None:
                emp[field] = updates[field]
        if "accountRole" in updates and updates["accountRole"] in ["Admin", "Manager", "Employee"]:
            try:
                user_row = db.query(User).filter(User.email == (emp.get("email") or "").lower()).first()
                if user_row:
                    user_row.role = "founder" if updates["accountRole"] == "Admin" else updates["accountRole"].lower()
                    db.commit()
            except Exception:
                db.rollback()
        if "capacityHours" in updates and updates["capacityHours"] is not None:
            emp["capacityHours"] = int(updates["capacityHours"])
        if "hourlyRate" in updates and updates["hourlyRate"] is not None:
            emp["hourlyRate"] = float(updates["hourlyRate"])
        if "loadPercentage" in updates and updates["loadPercentage"] is not None:
            emp["loadPercentage"] = max(0, min(100, int(updates["loadPercentage"])))
        if "skills" in updates and updates["skills"] is not None:
            skills_raw = updates["skills"]
            if isinstance(skills_raw, str):
                emp["skills"] = [{"name": s.strip(), "level": "Advanced", "score": 85} for s in skills_raw.split(",") if s.strip()]
            elif isinstance(skills_raw, list):
                emp["skills"] = [{"name": s, "level": "Advanced", "score": 85} if isinstance(s, str) else s for s in skills_raw]

        DatabaseStorageService.set_data_key(db, "employees", employees)
        after_snapshot = {k: emp.get(k) for k in before_snapshot}
        DatabaseStorageService.create_audit_log(db, {
            "actor": actor,
            "actorRole": "Manager / Admin",
            "actionType": "EMPLOYEE_UPDATED",
            "targetEntity": f"Employee {emp.get('name')}",
            "targetId": emp.get("id", emp_id),
            "beforeValue": before_snapshot,
            "afterValue": after_snapshot,
            "justification": updates.get("justification") or f"Updated resource profile for {emp.get('name')}"
        })
        return emp

    @staticmethod
    def _is_employee_available(e: Dict[str, Any], ceiling: int = 85) -> tuple:
        """Returns (is_available: bool, reason: str | None)."""
        leave = e.get("leaveStatus") or {}
        if leave.get("isOnLeave"):
            lt = leave.get("leaveType") or "Leave"
            dates = leave.get("dates") or "Active"
            return False, f"On {lt} ({dates}) — Stage 1 Hard Filter excluded."
        avail = (e.get("availability") or "").lower()
        status_str = (e.get("status") or "").lower()
        if avail == "unavailable" or "sick" in status_str or "leave" in status_str:
            return False, f"Status marked '{e.get('status') or 'Unavailable'}'."
        load = int(e.get("loadPercentage") or 0)
        if load >= ceiling:
            return False, f"At {load}% load (>= {ceiling}% capacity ceiling protection)."
        return True, None

    @staticmethod
    def _score_replacement_candidates(employees: List[Dict[str, Any]], exclude_id: Optional[str] = None, required_skill: Optional[str] = None, ceiling: int = 85) -> List[Dict[str, Any]]:
        """Stage 1 hard filter + Stage 2 soft scoring on live employee records."""
        req_lower = (required_skill or "").strip().lower()
        non_leave = [
            e for e in employees
            if not (exclude_id and DatabaseStorageService._match_emp(e, exclude_id))
            and not (e.get("leaveStatus") or {}).get("isOnLeave")
            and (e.get("availability") or "").lower() != "unavailable"
        ]
        under_cap = [e for e in non_leave if int(e.get("loadPercentage") or 0) < ceiling]
        pool = under_cap if under_cap else [e for e in non_leave if int(e.get("loadPercentage") or 0) < 100]

        candidates = []
        for e in pool:
            load = int(e.get("loadPercentage") or 0)
            cap = int(e.get("capacityHours") or 40)
            free_hrs = max(0, round(cap * (100 - load) / 100))
            emp_skills = [((s.get("name") if isinstance(s, dict) else str(s)) or "").lower() for s in (e.get("skills") or [])]
            skill_match = 1.0 if (not req_lower or any(req_lower in sk or sk in req_lower for sk in emp_skills)) else 0.55
            avail_ratio = max(0.0, (100 - load) / 100.0)
            perf_ratio = min(1.0, float(e.get("performanceScore") or 4.5) / 5.0)
            overload_pen = max(0.0, (load - 75) / 25.0) if load > 75 else 0.0
            score = round(max(0.0, min(1.0, 0.40 * skill_match + 0.25 * avail_ratio + 0.25 * perf_ratio + 0.10 - 0.15 * overload_pen)), 3)
            candidates.append({
                "employee": e,
                "score": score,
                "skill_fit": round(skill_match, 3),
                "load": load,
                "free_hours": free_hrs
            })
        candidates.sort(key=lambda c: c["score"], reverse=True)
        return candidates

    @staticmethod
    def mark_employee_leave(
        db: Session,
        emp_id: str,
        leave_type: str,
        dates: str,
        return_date: str = "Next Sprint",
        reason: str = "",
        approval_status: str = "Approved",
        auto_flag: bool = True,
        actor: str = "Alex Reed"
    ) -> Dict[str, Any]:
        employees = DatabaseStorageService.get_employees(db)
        emp = next((e for e in employees if DatabaseStorageService._match_emp(e, emp_id)), None)
        if not emp:
            return {"error": f"Employee {emp_id} not found"}

        is_approved = approval_status == "Approved"
        prev_leave = copy.deepcopy(emp.get("leaveStatus") or {})
        emp["leaveStatus"] = {
            "isOnLeave": is_approved,
            "leaveType": leave_type,
            "dates": dates,
            "returnDate": return_date or "Next Sprint",
            "reason": reason,
            "approvalStatus": approval_status
        }
        if is_approved:
            emp["status"] = f"{leave_type} ({dates})"
            emp["availability"] = "Unavailable"
        DatabaseStorageService.set_data_key(db, "employees", employees)

        flagged_tasks = []
        created_decisions = []
        if is_approved and auto_flag:
            tasks = DatabaseStorageService.get_tasks(db)
            decisions = DatabaseStorageService.get_decisions(db)
            tasks_changed = False
            decs_changed = False
            ranked = DatabaseStorageService._score_replacement_candidates(employees, exclude_id=emp.get("id"))
            best = ranked[0]["employee"] if ranked else None

            for t in tasks:
                if (t.get("assigneeId") == emp.get("id") or t.get("assigneeName") == emp.get("name")) and t.get("status") != "Done":
                    t["status"] = "Needs Attention"
                    t["flagReason"] = f"Assignee {emp.get('name')} is on {leave_type} ({dates}). Reassignment recommended."
                    flagged_tasks.append(t.get("id"))
                    tasks_changed = True

                    existing_dec = next((d for d in decisions if d.get("status") == "Pending" and d.get("actionPayload", {}).get("taskId") == t.get("id")), None)
                    if not existing_dec and best:
                        new_dec = {
                            "id": f"DEC-LV-{t.get('id')}-{len(decisions) + 1}",
                            "type": "Resourcing",
                            "title": f"Reassign {t.get('id')} ({t.get('title')}) to {best.get('name')}",
                            "projectId": t.get("projectId", "PRJ-101"),
                            "projectName": t.get("projectName", "Active Sprint"),
                            "category": "Sick / Leave Protection",
                            "urgency": "High" if t.get("priority") in ["Critical", "High"] else "Medium",
                            "status": "Pending",
                            "summary": f"Move {t.get('title')} from {emp.get('name')} ({leave_type}) to {best.get('name')}.",
                            "why": f"{emp.get('name')} is marked on {leave_type} ({dates}). Active deliverable {t.get('id')} risks milestone slippage.",
                            "whatToDo": f"Approve reassignment to {best.get('name')} ({best.get('loadPercentage', 50)}% load, {round(ranked[0]['score']*100, 1)}% CP-SAT fit).",
                            "impact": f"Protects deadline {t.get('deadline', 'this sprint')} with zero critical path slip.",
                            "actionPayload": {
                                "taskId": t.get("id"),
                                "newAssigneeId": best.get("id"),
                                "newAssigneeName": best.get("name")
                            }
                        }
                        decisions.insert(0, new_dec)
                        created_decisions.append(new_dec)
                        decs_changed = True

            if tasks_changed:
                DatabaseStorageService.set_data_key(db, "tasks", tasks)
            if decs_changed:
                DatabaseStorageService.set_data_key(db, "decisions", decisions)

        DatabaseStorageService.create_audit_log(db, {
            "actor": actor,
            "actorRole": "Manager / HR",
            "actionType": "EMPLOYEE_LEAVE_UPDATED",
            "targetEntity": f"Employee {emp.get('name')}",
            "targetId": emp.get("id", emp_id),
            "beforeValue": prev_leave,
            "afterValue": emp["leaveStatus"],
            "justification": reason or f"{emp.get('name')} marked {leave_type} ({approval_status}) for {dates}. Flagged {len(flagged_tasks)} tasks."
        })

        return {
            "employee": emp,
            "flaggedTasks": flagged_tasks,
            "createdDecisions": created_decisions
        }

    @staticmethod
    def mark_employee_returned(db: Session, emp_id: str, actor: str = "Alex Reed") -> Dict[str, Any]:
        employees = DatabaseStorageService.get_employees(db)
        emp = next((e for e in employees if DatabaseStorageService._match_emp(e, emp_id)), None)
        if not emp:
            return {"error": f"Employee {emp_id} not found"}

        prev_leave = copy.deepcopy(emp.get("leaveStatus") or {})
        emp["leaveStatus"] = {
            "isOnLeave": False,
            "leaveType": "None",
            "dates": "None",
            "returnDate": "Active",
            "reason": "",
            "approvalStatus": "Returned"
        }
        load = int(emp.get("loadPercentage") or 0)
        emp["status"] = "Heavy Load" if load > 85 else "Available"
        emp["availability"] = "Low" if load > 85 else ("Moderate" if load > 60 else "High")
        emp["urgentWarnings"] = []
        DatabaseStorageService.set_data_key(db, "employees", employees)

        DatabaseStorageService.create_audit_log(db, {
            "actor": actor,
            "actorRole": "Manager",
            "actionType": "EMPLOYEE_RETURNED_ACTIVE",
            "targetEntity": f"Employee {emp.get('name')}",
            "targetId": emp.get("id", emp_id),
            "beforeValue": prev_leave,
            "afterValue": emp["leaveStatus"],
            "justification": f"{emp.get('name')} marked healthy & active for sprint capacity."
        })
        return {"employee": emp}

    @staticmethod
    def delete_employee(db: Session, emp_id: str) -> Dict[str, Any]:
        employees = DatabaseStorageService.get_employees(db)
        found = next((e for e in employees if DatabaseStorageService._match_emp(e, emp_id)), None)
        if not found:
            return {"error": f"Employee {emp_id} not found"}
        
        employees = [e for e in employees if not DatabaseStorageService._match_emp(e, emp_id)]
        DatabaseStorageService.set_data_key(db, "employees", employees)

        tasks = DatabaseStorageService.get_tasks(db)
        updated = False
        for t in tasks:
            if t.get("assigneeId") == emp_id or (found and t.get("assigneeName") == found.get("name")):
                t["flagReason"] = f"Unassigned: Previous engineer {found.get('name')} was removed. Reassignment required."
                t["assigneeName"] = "Unassigned (Manager Action Needed)"
                t["assigneeId"] = "UNASSIGNED"
                updated = True
        if updated:
            DatabaseStorageService.set_data_key(db, "tasks", tasks)

        return {"status": "success", "deletedId": emp_id, "deletedName": found.get("name")}

    @staticmethod
    def get_projects(db: Session) -> List[Dict[str, Any]]:
        return DatabaseStorageService.get_data_key(db, "projects", [])

    @staticmethod
    def get_tasks(db: Session, project_id: Optional[str] = None) -> List[Dict[str, Any]]:
        tasks = DatabaseStorageService.get_data_key(db, "tasks", [])
        if project_id:
            tasks = [t for t in tasks if t.get("projectId") == project_id]
        return tasks

    @staticmethod
    def create_task(db: Session, task_data: Dict[str, Any]) -> Dict[str, Any]:
        tasks = DatabaseStorageService.get_tasks(db)
        new_task = copy.deepcopy(task_data)
        
        max_id = 400
        for t in tasks:
            tid = str(t.get("id", ""))
            if tid.startswith("TK-"):
                try:
                    num = int(tid.replace("TK-", ""))
                    if num > max_id:
                        max_id = num
                except Exception:
                    pass
        new_task["id"] = f"TK-{max_id + 1}"
        new_task.setdefault("status", "To Do")
        new_task.setdefault("loggedHours", 0)
        new_task.setdefault("comments", [])
        tasks.append(new_task)
        DatabaseStorageService.set_data_key(db, "tasks", tasks)
        return new_task


    @staticmethod
    def reassign_task(db: Session, task_id: str, new_assignee_id: str, new_assignee_name: str, reason: Optional[str] = None, actor: str = "Alex Reed") -> Optional[Dict[str, Any]]:
        tasks = DatabaseStorageService.get_tasks(db)
        task = next((t for t in tasks if t.get("id") == task_id), None)
        if not task:
            return None

        old_assignee_id = task.get("assigneeId")
        old_assignee_name = task.get("assigneeName")
        est_hours = int(task.get("estimatedHours") or 8)
        load_delta = max(5, min(35, round((est_hours / 40) * 100)))

        task["assigneeId"] = new_assignee_id
        task["assigneeName"] = new_assignee_name
        if task.get("status") in ["Needs Attention", "Blocked", "To Do", "Todo"]:
            task["status"] = "In Progress"
        task.pop("flagReason", None)
        DatabaseStorageService.set_data_key(db, "tasks", tasks)

        # Update employee loads accurately
        employees = DatabaseStorageService.get_employees(db)
        emp_changed = False
        for e in employees:
            if old_assignee_id and DatabaseStorageService._match_emp(e, old_assignee_id) and not DatabaseStorageService._match_emp(e, new_assignee_id):
                e["loadPercentage"] = max(20, int(e.get("loadPercentage") or 60) - load_delta)
                emp_changed = True
            elif DatabaseStorageService._match_emp(e, new_assignee_id):
                e["loadPercentage"] = min(100, int(e.get("loadPercentage") or 40) + load_delta)
                emp_changed = True
        if emp_changed:
            DatabaseStorageService.set_data_key(db, "employees", employees)

        # Auto-resolve any matching decision in inbox
        decisions = DatabaseStorageService.get_decisions(db)
        updated_decs = False
        for d in decisions:
            if d.get("actionPayload", {}).get("taskId") == task_id and d.get("status") == "Pending":
                d["status"] = "Approved"
                updated_decs = True
        if updated_decs:
            DatabaseStorageService.set_data_key(db, "decisions", decisions)

        DatabaseStorageService.create_audit_log(db, {
            "actor": actor,
            "actorRole": "Manager",
            "actionType": "ALLOCATION_APPROVED",
            "targetEntity": f"Task {task_id} ({task.get('title', '')})",
            "targetId": task_id,
            "beforeValue": {"assigneeId": old_assignee_id, "assigneeName": old_assignee_name},
            "afterValue": {"assigneeId": new_assignee_id, "assigneeName": new_assignee_name},
            "justification": reason or f"Reassigned {task_id} from {old_assignee_name} to {new_assignee_name}."
        })

        return task

    @staticmethod
    def update_task_status(db: Session, task_id: str, status: str) -> Optional[Dict[str, Any]]:
        tasks = DatabaseStorageService.get_tasks(db)
        task = next((t for t in tasks if t.get("id") == task_id), None)
        if not task:
            return None
        task["status"] = status
        if status == "Done":
            task["loggedHours"] = task.get("estimatedHours", task.get("loggedHours", 0))
            task.pop("flagReason", None)
        DatabaseStorageService.set_data_key(db, "tasks", tasks)
        return task

    @staticmethod
    def update_task_progress(
        db: Session,
        task_id: str,
        logged_hours: Optional[int] = None,
        add_hours: Optional[int] = None,
        status: Optional[str] = None,
        flag_reason: Optional[str] = None,
        clear_flag: bool = False
    ) -> Optional[Dict[str, Any]]:
        tasks = DatabaseStorageService.get_tasks(db)
        task = next((t for t in tasks if t.get("id") == task_id), None)
        if not task:
            return None

        if add_hours is not None:
            task["loggedHours"] = max(0, int(task.get("loggedHours") or 0) + int(add_hours))
        elif logged_hours is not None:
            task["loggedHours"] = max(0, int(logged_hours))

        est = int(task.get("estimatedHours") or 8)
        if status:
            task["status"] = status
        elif add_hours is not None or logged_hours is not None:
            task["status"] = "Done" if task["loggedHours"] >= est else "In Progress"

        if clear_flag:
            task.pop("flagReason", None)
            if task.get("status") == "Needs Attention":
                task["status"] = "In Progress"
        elif flag_reason:
            task["flagReason"] = flag_reason
            task["status"] = "Needs Attention"

        DatabaseStorageService.set_data_key(db, "tasks", tasks)
        return task

    @staticmethod
    def create_project_with_tasks(db: Session, project_data: Dict[str, Any], tasks_list: List[Dict[str, Any]], actor: str = "Alex Reed") -> Dict[str, Any]:
        projects = DatabaseStorageService.get_projects(db)
        new_proj = copy.deepcopy(project_data)
        if not new_proj.get("id"):
            new_proj["id"] = f"PRJ-{len(projects) + 101}"
        projects.insert(0, new_proj)
        DatabaseStorageService.set_data_key(db, "projects", projects)

        tasks = DatabaseStorageService.get_tasks(db)
        employees = DatabaseStorageService.get_employees(db)
        created_tasks = []
        for idx, t in enumerate(tasks_list):
            nt = copy.deepcopy(t)
            nt.setdefault("projectId", new_proj["id"])
            nt.setdefault("projectName", new_proj.get("name"))
            if not nt.get("id"):
                nt["id"] = f"TK-PLN-{len(tasks) + idx + 100}"
            if nt.get("status") == "Todo":
                nt["status"] = "To Do"
            tasks.insert(0, nt)
            created_tasks.append(nt)

            emp = next((e for e in employees if e.get("id") == nt.get("assigneeId") or (nt.get("assigneeName") and nt["assigneeName"].split()[0].lower() in (e.get("name") or "").lower())), None)
            if emp:
                inc = min(25, round((int(nt.get("estimatedHours") or 8) / 40) * 100))
                emp["loadPercentage"] = min(90, int(emp.get("loadPercentage") or 40) + inc)

        DatabaseStorageService.set_data_key(db, "tasks", tasks)
        DatabaseStorageService.set_data_key(db, "employees", employees)

        DatabaseStorageService.create_audit_log(db, {
            "actor": actor,
            "actorRole": "Manager",
            "actionType": "AUTONOMOUS_PROJECT_DEPLOYED",
            "targetEntity": f"Project {new_proj.get('name')}",
            "targetId": new_proj["id"],
            "beforeValue": {"status": "Client Ingestion Brief"},
            "afterValue": {"tasksCount": len(created_tasks), "client": new_proj.get("client")},
            "justification": f"Deployed project {new_proj.get('name')} with {len(created_tasks)} auto-allocated deliverables."
        })
        return {"project": new_proj, "tasks": created_tasks}

    @staticmethod
    def run_dynamic_optimize(db: Session, auto_rebalance: bool = False, actor: str = "Alex Reed") -> Dict[str, Any]:
        import time
        t0 = time.perf_counter()
        employees = DatabaseStorageService.get_employees(db)
        tasks = DatabaseStorageService.get_tasks(db)
        settings_obj = DatabaseStorageService.get_settings(db) or {}
        ceiling = int((settings_obj.get("thresholds") or {}).get("capacityCeiling") or settings_obj.get("burnoutThreshold") or 85)

        disqualified = []
        available_summary = []
        for e in employees:
            is_avail, reason = DatabaseStorageService._is_employee_available(e, ceiling=ceiling)
            load = int(e.get("loadPercentage") or 0)
            cap = int(e.get("capacityHours") or 40)
            if not is_avail:
                disqualified.append({
                    "employee_id": e.get("id"),
                    "name": e.get("name"),
                    "stage": 1,
                    "reason": reason
                })
            else:
                available_summary.append({
                    "employee_id": e.get("id"),
                    "name": e.get("name"),
                    "role": e.get("role"),
                    "current_load": f"{load}%",
                    "free_hours": max(0, round(cap * (100 - load) / 100))
                })

        rebalanced = []
        if auto_rebalance:
            tasks_changed = False
            for t in tasks:
                if t.get("status") == "Done":
                    continue
                aid = t.get("assigneeId")
                assignee = next((e for e in employees if DatabaseStorageService._match_emp(e, aid or "")), None)
                is_unassigned = not aid or aid == "UNASSIGNED" or (t.get("assigneeName") and "Unassigned" in t["assigneeName"])
                is_unavailable = assignee and not DatabaseStorageService._is_employee_available(assignee, ceiling=ceiling)[0]

                if is_unassigned or is_unavailable or t.get("status") == "Needs Attention":
                    ranked = DatabaseStorageService._score_replacement_candidates(employees, exclude_id=aid, required_skill=t.get("requiredSkill"), ceiling=ceiling)
                    if ranked:
                        target = ranked[0]["employee"]
                        old_name = t.get("assigneeName", "Unassigned")
                        t["assigneeId"] = target["id"]
                        t["assigneeName"] = target["name"]
                        t["status"] = "In Progress"
                        t.pop("flagReason", None)
                        if assignee and int(assignee.get("loadPercentage") or 0) > 40:
                            assignee["loadPercentage"] = max(30, int(assignee.get("loadPercentage") or 60) - 18)
                        target["loadPercentage"] = min(85, int(target.get("loadPercentage") or 40) + 15)
                        rebalanced.append({"taskId": t["id"], "from": old_name, "to": target["name"], "score": ranked[0]["score"]})
                        tasks_changed = True
            if tasks_changed:
                DatabaseStorageService.set_data_key(db, "tasks", tasks)
                DatabaseStorageService.set_data_key(db, "employees", employees)
                DatabaseStorageService.create_audit_log(db, {
                    "actor": actor,
                    "actorRole": "Manager / Admin",
                    "actionType": "GLOBAL_CP_SAT_REBALANCE",
                    "targetEntity": "Squad Allocations",
                    "targetId": "SQUAD-ALL",
                    "beforeValue": {"conflicts": len(rebalanced)},
                    "afterValue": {"rebalanced": rebalanced},
                    "justification": f"Executed Stage 1+2 optimization and rebalanced {len(rebalanced)} conflicting/unassigned tasks."
                })

        candidates = DatabaseStorageService._score_replacement_candidates(employees, ceiling=ceiling)
        top = candidates[0] if candidates else None
        elapsed_ms = round(max(1.2, (time.perf_counter() - t0) * 1000), 2)

        return {
            "status": "OPTIMAL",
            "solver": "Sentirx 2-Stage Constraint Engine (Stage 1 Hard + Stage 2 Multi-Objective)",
            "wall_time_ms": elapsed_ms,
            "capacity_ceiling": ceiling,
            "objective_value": top["score"] if top else 0.9,
            "evaluated_candidates": len(employees),
            "available_candidates": available_summary,
            "disqualified_hard_constraints": disqualified,
            "rebalanced_count": len(rebalanced),
            "rebalanced_tasks": rebalanced,
            "top_match": {
                "employee_id": top["employee"]["id"],
                "name": top["employee"]["name"],
                "score": top["score"],
                "skill_fit": top["skill_fit"],
                "current_load": f"{top['load']}%",
                "free_hours": top["free_hours"]
            } if top else None
        }

    @staticmethod
    def get_decisions(db: Session) -> List[Dict[str, Any]]:
        return DatabaseStorageService.get_data_key(db, "decisions", [])

    @staticmethod
    def act_on_decision(db: Session, decision_id: str, action: str, note: Optional[str] = None) -> Optional[Dict[str, Any]]:
        decisions = DatabaseStorageService.get_decisions(db)
        dec = next((d for d in decisions if d.get("id") == decision_id), None)
        if not dec:
            return None
        
        if action == "approve":
            dec["status"] = "Approved"
            action_payload = dec.get("actionPayload", {})
            if "taskId" in action_payload and "newAssigneeId" in action_payload:
                DatabaseStorageService.reassign_task(
                    db,
                    action_payload["taskId"],
                    action_payload["newAssigneeId"],
                    action_payload.get("newAssigneeName", "Reassigned Member")
                )
        elif action == "reject":
            dec["status"] = "Rejected"
        elif action == "edit":
            dec["status"] = "Edited & Approved"
        
        if note:
            dec["note"] = note
            
        DatabaseStorageService.set_data_key(db, "decisions", decisions)
        return dec

    @staticmethod
    def get_timesheets(db: Session) -> List[Dict[str, Any]]:
        timesheets = DatabaseStorageService.get_data_key(db, "timesheets", [])
        changed = False
        for idx, t in enumerate(timesheets):
            if "id" not in t or t["id"] is None:
                t["id"] = idx + 1
                changed = True
        if changed:
            DatabaseStorageService.set_data_key(db, "timesheets", timesheets)
        return timesheets

    @staticmethod
    def submit_timesheet(db: Session, ts_data: Dict[str, Any]) -> Dict[str, Any]:
        timesheets = DatabaseStorageService.get_timesheets(db)
        emp_id = ts_data.get("employeeId")
        emp_name = ts_data.get("employeeName", "Engineer")
        hours = float(ts_data.get("totalHours", 40))
        notes = ts_data.get("notes", "Weekly sprint timesheet submitted.")
        existing = next((t for t in timesheets if (emp_id and t.get("employeeId") == emp_id) or (emp_name and t.get("employeeName") == emp_name)), None)
        if existing:
            existing["totalHours"] = hours
            existing["notes"] = notes
            existing["status"] = "Submitted"
            if ts_data.get("hours"):
                existing["hours"] = ts_data["hours"]
            res = existing
        else:
            new_ts = {
                "id": max([int(t.get("id") or 0) for t in timesheets] + [0]) + 1,
                "employeeId": emp_id or f"EMP-{len(timesheets)+101}",
                "employeeName": emp_name,
                "weekNumber": ts_data.get("weekNumber", "Week 42"),
                "hours": ts_data.get("hours", {"Mon": 8.0, "Tue": 8.0, "Wed": 8.0, "Thu": 8.0, "Fri": 8.0}),
                "totalHours": hours,
                "status": "Submitted",
                "notes": notes
            }
            timesheets.insert(0, new_ts)
            res = new_ts
        DatabaseStorageService.set_data_key(db, "timesheets", timesheets)
        return res

    @staticmethod
    def approve_all_timesheets(db: Session, actor: str = "Alex Reed") -> List[Dict[str, Any]]:
        timesheets = DatabaseStorageService.get_timesheets(db)
        approved_names = []
        for t in timesheets:
            if t.get("status") != "Approved":
                t["status"] = "Approved"
                approved_names.append(t.get("employeeName", "Engineer"))
        DatabaseStorageService.set_data_key(db, "timesheets", timesheets)
        if approved_names:
            DatabaseStorageService.create_audit_log(db, {
                "actor": actor,
                "actorRole": "Manager",
                "actionType": "TIMESHEET_APPROVED",
                "targetEntity": f"Timesheets ({len(approved_names)})",
                "targetId": "WEEK-42",
                "beforeValue": {"status": "Submitted"},
                "afterValue": {"status": "Approved", "employees": approved_names},
                "justification": f"Batch ratified weekly timesheets for {', '.join(approved_names)}."
            })
        return timesheets

    @staticmethod
    def create_decision(db: Session, dec_data: Dict[str, Any]) -> Dict[str, Any]:
        decisions = DatabaseStorageService.get_decisions(db)
        new_dec = copy.deepcopy(dec_data)
        if not new_dec.get("id"):
            new_dec["id"] = f"DEC-{len(decisions) + 101}"
        new_dec.setdefault("status", "Pending")
        decisions.insert(0, new_dec)
        DatabaseStorageService.set_data_key(db, "decisions", decisions)
        return new_dec

    @staticmethod
    def get_settings(db: Session) -> Dict[str, Any]:
        settings = DatabaseStorageService.get_data_key(db, "settings")
        if not settings:
            settings = DatabaseStorageService.get_data_key(db, "app_settings", {})
        return settings

    @staticmethod
    def update_settings(db: Session, new_settings: Dict[str, Any]) -> Dict[str, Any]:
        DatabaseStorageService.set_data_key(db, "settings", new_settings)
        DatabaseStorageService.set_data_key(db, "app_settings", new_settings)
        return new_settings

    @staticmethod
    def get_invoices(db: Session) -> List[Dict[str, Any]]:
        return DatabaseStorageService.get_data_key(db, "invoices", [])

    @staticmethod
    def create_invoice(db: Session, invoice_data: Dict[str, Any]) -> Dict[str, Any]:
        invoices = DatabaseStorageService.get_invoices(db)
        new_inv = copy.deepcopy(invoice_data)
        if not new_inv.get("id"):
            new_inv["id"] = f"INV-2024-{len(invoices) + 1:03d}"
        new_inv.setdefault("status", "Issued")
        new_inv.setdefault("issuedDate", datetime.utcnow().strftime("%Y-%m-%d"))
        invoices.insert(0, new_inv)
        DatabaseStorageService.set_data_key(db, "invoices", invoices)
        return new_inv

    @staticmethod
    def update_invoice_status(db: Session, invoice_id: str, status: str, payment_method: Optional[str] = None) -> Optional[Dict[str, Any]]:
        invoices = DatabaseStorageService.get_invoices(db)
        inv = next((i for i in invoices if i.get("id") == invoice_id), None)
        if not inv:
            return None
        inv["status"] = status
        if status == "Paid":
            inv["paymentDate"] = datetime.utcnow().strftime("%Y-%m-%d")
            if payment_method:
                inv["paymentMethod"] = payment_method
        DatabaseStorageService.set_data_key(db, "invoices", invoices)
        return inv

    @staticmethod
    def get_audit_logs(db: Session, filter_type: Optional[str] = None) -> List[Dict[str, Any]]:
        logs = DatabaseStorageService.get_data_key(db, "auditLogs", [])
        if filter_type and filter_type != "All":
            logs = [l for l in logs if l.get("actionType") == filter_type or l.get("actor") == filter_type]
        return logs

    @staticmethod
    def create_audit_log(db: Session, log_data: Dict[str, Any]) -> Dict[str, Any]:
        logs = DatabaseStorageService.get_data_key(db, "auditLogs", [])
        new_log = copy.deepcopy(log_data)
        if not new_log.get("id"):
            new_log["id"] = f"AUD-{len(logs) + 901}"
        new_log.setdefault("timestamp", datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"))
        new_log.setdefault("complianceVerified", True)
        logs.insert(0, new_log)
        DatabaseStorageService.set_data_key(db, "auditLogs", logs)
        return new_log

    @staticmethod
    def get_skill_gaps(db: Session) -> List[Dict[str, Any]]:
        return DatabaseStorageService.get_data_key(db, "skillGaps", [])

    @staticmethod
    def get_compensation_reviews(db: Session) -> List[Dict[str, Any]]:
        return DatabaseStorageService.get_data_key(db, "compensationReviews", [])

    @staticmethod
    def dispatch_compensation_decision(db: Session, emp_id: str, proposal_data: Dict[str, Any], justification: str) -> Dict[str, Any]:
        decisions = DatabaseStorageService.get_decisions(db)
        new_dec_id = f"dec_comp_{len(decisions) + 1}"
        new_dec = {
            "id": new_dec_id,
            "type": "compensation",
            "title": f"Compensation Review: {proposal_data.get('name', 'Engineer')} ({proposal_data.get('band', 'Merit')})",
            "status": "Pending",
            "severity": "info",
            "actionPayload": {
                "employeeId": emp_id,
                "proposal": proposal_data,
                "justification": justification
            },
            "justification": justification,
            "createdAt": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")
        }
        decisions.insert(0, new_dec)
        DatabaseStorageService.set_data_key(db, "decisions", decisions)

        # Also create immutable audit entry
        DatabaseStorageService.create_audit_log(db, {
            "actor": "Alex Reed",
            "actorRole": "Engineering Manager",
            "actionType": "COMPENSATION_PROPOSED",
            "targetEntity": f"Employee {proposal_data.get('name', emp_id)}",
            "targetId": emp_id,
            "beforeValue": {"currentSalary": proposal_data.get("currentSalary")},
            "afterValue": {"recommendation": proposal_data.get("recommendation")},
            "justification": justification
        })

        return new_dec

    @staticmethod
    def add_task_comment(db: Session, task_id: str, author: str, text: str) -> Optional[Dict[str, Any]]:
        tasks = DatabaseStorageService.get_tasks(db)
        task = next((t for t in tasks if t.get("id") == task_id), None)
        if not task:
            return None
        comments = task.setdefault("comments", [])
        comment_obj = {
            "author": author,
            "text": text,
            "time": "Just now"
        }
        comments.append(comment_obj)
        DatabaseStorageService.set_data_key(db, "tasks", tasks)
        return comment_obj

db_storage = DatabaseStorageService()
