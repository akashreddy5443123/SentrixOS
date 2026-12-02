"""
Comprehensive Test Suite for Supabase / SQL Database Persistence and User Authentication
"""

import os
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_auth_and_database_persistence():
    print("\n================== DATABASE & AUTH VERIFICATION SUITE ==================")

    # 1. User Signup
    print("\n[STEP 1] Testing User Registration...")
    signup_payload = {
        "email": "sarah.lead@sentirx.ai",
        "password": "PasswordSecure2026!",
        "role": "Manager"
    }
    signup_res = client.post("/api/auth/signup", json=signup_payload)
    if signup_res.status_code == 400:
        login_res = client.post("/api/auth/login", json={"email": signup_payload["email"], "password": signup_payload["password"]})
        assert login_res.status_code == 200, f"Login failed: {login_res.text}"
        auth_data = login_res.json()
    else:
        assert signup_res.status_code == 201, f"Signup failed: {signup_res.text}"
        auth_data = signup_res.json()

    token = auth_data["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    print(f"  [OK] User authenticated. JWT token issued: {token[:20]}...")

    # 2. Get Me / Session Check
    print("\n[STEP 2] Testing Authenticated Session (/api/auth/me)...")
    me_res = client.get("/api/auth/me", headers=headers)
    assert me_res.status_code == 200, f"Get /me failed: {me_res.text}"
    profile = me_res.json()["profile"]
    assert profile["email"] == signup_payload["email"]
    print(f"  [OK] Authenticated Profile verified: {profile['name']} ({profile['role']})")

    # 3. Create Task & Verify DB Persistence
    print("\n[STEP 3] Testing Task Creation & Persistent DB Saving...")
    task_payload = {
        "projectId": "PRJ-001",
        "title": "Build Supabase Webhook Consumer",
        "description": "Listen to real-time events from Supabase database.",
        "assigneeId": "EMP-002",
        "assigneeName": "Priya Nair",
        "estimatedHours": 8,
        "priority": "High",
        "deadline": "2026-10-15"
    }
    create_res = client.post("/api/tasks", json=task_payload, headers=headers)
    assert create_res.status_code == 200, f"Task creation failed: {create_res.text}"
    created_task = create_res.json()
    task_id = created_task["id"]
    print(f"  [OK] Task created with ID: {task_id}")

    # Query tasks to confirm it persists in the database
    get_tasks_res = client.get("/api/tasks", headers=headers)
    assert get_tasks_res.status_code == 200
    all_tasks = get_tasks_res.json()
    persisted_task = next((t for t in all_tasks if t.get("id") == task_id), None)
    assert persisted_task is not None, "Task was not found in database!"
    assert persisted_task["title"] == task_payload["title"]
    print("  [OK] Task persistence verified across queries.")

    # 4. Update Task Status
    print("\n[STEP 4] Testing Task Status Update...")
    patch_res = client.patch(f"/api/tasks/{task_id}/status", json={"status": "In Progress"}, headers=headers)
    assert patch_res.status_code == 200
    assert patch_res.json()["status"] == "In Progress"
    print("  [OK] Status updated to 'In Progress' and persisted.")

    # 5. Reassign Task
    print("\n[STEP 5] Testing Task Reassignment...")
    reassign_res = client.post(f"/api/tasks/{task_id}/reassign", json={
        "newAssigneeId": "EMP-005",
        "newAssigneeName": "Anu Deshmukh",
        "reason": "Expertise in event queues"
    }, headers=headers)
    assert reassign_res.status_code == 200
    updated_reassigned = reassign_res.json()["task"]
    assert updated_reassigned["assigneeId"] == "EMP-005"
    print(f"  [OK] Task reassigned to {updated_reassigned['assigneeName']} and saved.")

    # 6. Award Stars
    print("\n[STEP 6] Testing Employee Morale Stars & Badges...")
    star_res = client.post("/api/employees/EMP-002/stars", json={
        "stars": 2,
        "badge": "⭐ Supabase Champion"
    }, headers=headers)
    assert star_res.status_code == 200
    print(f"  [OK] Stars awarded successfully to Priya Nair. Status: {star_res.json()['status']}")

    # 7. Action on Decision
    print("\n[STEP 7] Testing Decision Approval in Decision Inbox...")
    decs_res = client.get("/api/decisions", headers=headers)
    assert decs_res.status_code == 200
    decs = decs_res.json()
    if decs:
        target_dec_id = decs[0]["id"]
        dec_action_res = client.post(f"/api/decisions/{target_dec_id}/action", json={
            "action": "approve",
            "note": "Approved during verification suite"
        }, headers=headers)
        assert dec_action_res.status_code == 200
        print(f"  [OK] Decision {target_dec_id} approved and persisted in database.")

    # 8. Settings Update
    print("\n[STEP 8] Testing App Settings Persistence...")
    settings_payload = {
        "engineOptimization": True,
        "supabaseSyncEnabled": True,
        "autoRebalance": False
    }
    set_res = client.put("/api/settings", json=settings_payload, headers=headers)
    assert set_res.status_code == 200
    assert set_res.json()["supabaseSyncEnabled"] is True
    print("  [OK] Settings saved to database.")

    print("\n================== ALL DATABASE & AUTH CHECKS PASSED! ==================\n")

if __name__ == "__main__":
    test_auth_and_database_persistence()
