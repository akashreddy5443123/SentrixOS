"""
Verification Suite for Manager Resource, Progress, Sick/Leave & Rebalancing APIs
"""

import os
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_manager_full_lifecycle():
    print("\n================== MANAGER RESOURCE & SICK-LEAVE SUITE ==================")

    # 1. Create a task assigned to Priya Nair (EMP-102)
    task_res = client.post("/api/tasks", json={
        "projectId": "PRJ-101",
        "projectName": "The Daily Roast",
        "title": "Checkout 3DS Verification",
        "description": "Verify 3DS webhook signature",
        "assigneeId": "EMP-102",
        "assigneeName": "Priya Nair",
        "estimatedHours": 10,
        "priority": "Critical",
        "deadline": "2026-11-30"
    })
    assert task_res.status_code == 200, task_res.text
    task = task_res.json()
    task_id = task["id"]
    print(f"  [OK] Created task {task_id} assigned to Priya Nair")

    # 2. Log partial progress (+4h)
    prog_res = client.patch(f"/api/tasks/{task_id}/progress", json={"addHours": 4})
    assert prog_res.status_code == 200, prog_res.text
    assert prog_res.json()["loggedHours"] == 4
    assert prog_res.json()["status"] == "In Progress"
    print(f"  [OK] Logged +4h progress -> status={prog_res.json()['status']}")

    # 3. Manager marks Priya Nair as Sick Leave -> verifies colliding task auto-flagged & decision proposed
    leave_res = client.post("/api/employees/EMP-102/leave", json={
        "leaveType": "Sick Leave",
        "dates": "Thu - Fri",
        "returnDate": "Mon",
        "reason": "High fever",
        "approvalStatus": "Approved",
        "autoFlag": True
    })
    assert leave_res.status_code == 200, leave_res.text
    leave_data = leave_res.json()
    assert leave_data["employee"]["leaveStatus"]["isOnLeave"] is True
    assert task_id in leave_data["flaggedTasks"], f"Expected {task_id} in flaggedTasks: {leave_data}"
    assert len(leave_data["createdDecisions"]) >= 1
    print(f"  [OK] Marked Priya Sick Leave -> flagged {len(leave_data['flaggedTasks'])} task(s), created {len(leave_data['createdDecisions'])} Decision Inbox proposal(s)")

    # 4. Run dynamic optimize & rebalance
    opt_res = client.post("/api/allocation/optimize", json={})
    assert opt_res.status_code == 200, opt_res.text
    opt = opt_res.json()
    assert opt["status"] == "OPTIMAL"
    assert any(d["employee_id"] == "EMP-102" for d in opt["disqualified_hard_constraints"])
    assert all(a["employee_id"] != "EMP-102" for a in opt["available_candidates"])
    print(f"  [OK] Dynamic optimizer disqualified EMP-102 while sick & listed {len(opt['available_candidates'])} available ({opt['wall_time_ms']}ms)")

    rebal_res = client.post("/api/allocation/rebalance", json={"actor": "Alex Reed"})
    assert rebal_res.status_code == 200, rebal_res.text
    rebal = rebal_res.json()
    assert rebal["rebalanced_count"] >= 1
    print(f"  [OK] Auto-rebalance reassigned {rebal['rebalanced_count']} task(s) away from sick/overloaded engineers")

    # 5. Manager marks Priya Nair back healthy
    ret_res = client.post("/api/employees/EMP-102/return")
    assert ret_res.status_code == 200, ret_res.text
    assert ret_res.json()["employee"]["leaveStatus"]["isOnLeave"] is False
    assert ret_res.json()["employee"]["status"] in ("Available", "Heavy Load")
    print("  [OK] Marked Priya Nair back healthy & active")

    # 6. Manager updates employee capacity & role
    upd_res = client.patch("/api/employees/EMP-104", json={
        "capacityHours": 32,
        "hourlyRate": 115.0,
        "skills": ["React", "TypeScript", "PostgreSQL"]
    })
    assert upd_res.status_code == 200, upd_res.text
    assert upd_res.json()["capacityHours"] == 32
    print("  [OK] Updated Vikram Rao resource capacity to 32h/wk")

    # 7. Deploy project + tasks from planner
    proj_res = client.post("/api/projects", json={
        "project": {"name": "Manager Test Initiative", "client": "Acme Corp", "status": "In Progress"},
        "tasks": [{"title": "Setup Telemetry", "description": "API", "assigneeId": "EMP-103", "assigneeName": "Anu Deshmukh", "estimatedHours": 8, "status": "To Do"}]
    })
    assert proj_res.status_code == 200, proj_res.text
    assert proj_res.json()["tasks"][0]["status"] == "To Do"
    print("  [OK] Deployed project & tasks to persistent storage")

    # 8. Submit and approve all timesheets
    ts_res = client.post("/api/timesheets", json={"employeeId": "EMP-104", "employeeName": "Vikram Rao", "totalHours": 36, "notes": "Sprint delivery"})
    assert ts_res.status_code == 200, ts_res.text
    app_all = client.post("/api/timesheets/approve-all")
    assert app_all.status_code == 200, app_all.text
    assert all(t["status"] == "Approved" for t in app_all.json()["timesheets"])
    print("  [OK] Submitted & batch-approved all pending timesheets")

    # 9. Admin adds a new Manager and a new Employee, and both can log in
    mgr_res = client.post("/api/employees", json={
        "name": "Maya Lin",
        "accountRole": "Manager",
        "role": "Engineering Manager",
        "department": "Engineering Leadership",
        "email": "maya.lin@sentirx.ai",
        "password": "password123",
        "skills": ["Architecture", "FastAPI"]
    })
    assert mgr_res.status_code == 200, mgr_res.text
    assert mgr_res.json()["accountRole"] == "Manager"

    emp_res = client.post("/api/employees", json={
        "name": "Rohan Verma",
        "accountRole": "Employee",
        "role": "Full-Stack Engineer",
        "department": "Engineering",
        "email": "rohan.verma@sentirx.ai",
        "password": "password123",
        "skills": ["React", "PostgreSQL"]
    })
    assert emp_res.status_code == 200, emp_res.text
    assert emp_res.json()["accountRole"] == "Employee"

    login_mgr = client.post("/api/auth/login", json={"email": "maya.lin@sentirx.ai", "password": "password123"})
    assert login_mgr.status_code == 200, login_mgr.text
    assert login_mgr.json()["role"] == "Manager"
    assert login_mgr.json()["name"] == "Maya Lin"

    login_emp = client.post("/api/auth/login", json={"email": "rohan.verma@sentirx.ai", "password": "password123"})
    assert login_emp.status_code == 200, login_emp.text
    assert login_emp.json()["role"] == "Employee"
    assert login_emp.json()["name"] == "Rohan Verma"
    print("  [OK] Admin added Manager (Maya Lin) & Employee (Rohan Verma) with live login accounts")

    print("================== ALL MANAGER LIFECYCLE CHECKS PASSED! ==================\n")


if __name__ == "__main__":
    test_manager_full_lifecycle()
