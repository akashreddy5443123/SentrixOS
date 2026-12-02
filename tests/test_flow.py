import os
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal
from app.models.scoring import Decision
from app.models.ops import AuditLog
from app.models.project import Task, Allocation
from scripts.seed import seed_database

client = TestClient(app)

def run_tests():
    seed_database()
    print("\n================== SENTIRX OS BACKEND TEST SUITE ==================")


    # 0. Health check
    print("\n[STEP 0] Checking Health endpoint...")
    res = client.get("/health")
    assert res.status_code == 200, f"Health check failed: {res.text}"
    print(f"  [OK] /health -> {res.json()}")

    # 1. Signup with role: "manager"
    print("\n[STEP 1] Testing POST /auth/signup (role: manager)...")
    signup_payload = {
        "email": "test.manager@sentirx.ai",
        "password": "ManagerPass123!",
        "role": "manager"
    }
    res = client.post("/auth/signup", json=signup_payload)
    if res.status_code == 400:
        # If already exists, log in
        login_res = client.post("/auth/login", json={"email": signup_payload["email"], "password": signup_payload["password"]})
        assert login_res.status_code == 200, f"Login fallback failed: {login_res.text}"
        token = login_res.json()["access_token"]
    else:
        assert res.status_code == 201, f"Signup failed: {res.text}"
        token = res.json()["access_token"]
    
    headers = {"Authorization": f"Bearer {token}"}
    print(f"  [OK] Received Manager JWT token successfully.")

    # 2. Allocation recommendation endpoint
    print("\n[STEP 2] Testing POST /allocation/recommend...")
    recommend_payload = {
        "required_skills": ["python", "fastapi"],
        "required_hours": 16,
        "window_start": "2026-09-23",
        "window_end": "2026-09-30",
        "task_id": "TSK-001",
        "project_id": "PRJ-001"
    }
    res = client.post("/allocation/recommend", json=recommend_payload, headers=headers)
    assert res.status_code == 200, f"Allocation recommend failed: {res.text}"
    rec_data = res.json()
    candidates = rec_data["candidates"]
    assert len(candidates) > 0, "No eligible candidates returned!"
    
    print(f"  [INFO] Total eligible candidates evaluated: {len(candidates)}")
    for i, c in enumerate(candidates, 1):
        print(f"    Rank #{i}: {c['name']} (ID: {c['employee_id']}) - Score: {c['score']} | Breakdown: {c['breakdown']}")

    top_candidate = candidates[0]
    assert top_candidate["name"] == "Priya Nair", f"Expected Priya Nair to rank highest, but got {top_candidate['name']}"
    print(f"  [OK] Priya Nair correctly ranked #1 with score {top_candidate['score']}!")

    # Verify Rahul Sharma was excluded due to leave conflict during 2026-09-23 to 2026-09-30
    candidate_ids = [c["employee_id"] for c in candidates]
    assert "EMP-001" not in candidate_ids, "Rahul Sharma (EMP-001) should be excluded due to leave conflict!"
    print("  [OK] Rahul Sharma (on leave) was correctly filtered out by Stage 1 hard filter.")

    # 3. Decision Inbox pending decision check
    print("\n[STEP 3] Testing GET /decisions?status=pending...")
    res = client.get("/decisions?status=pending", headers=headers)
    assert res.status_code == 200, f"Get decisions failed: {res.text}"
    decisions = res.json()
    assert len(decisions) > 0, "No pending decisions found!"
    matching_decision = next((d for d in decisions if d["type"] == "resourcing"), None)
    assert matching_decision is not None, "Resourcing decision not found in inbox!"
    print(f"  [OK] Found pending resourcing decision (ID: {matching_decision['decision_id']}) with proposal data.")

    # 4. Allocation approval endpoint
    print("\n[STEP 4] Testing POST /allocation/approve...")
    approve_payload = {
        "task_id": "TSK-001",
        "employee_id": top_candidate["employee_id"],
        "allocation_pct": 100.0,
        "start_date": "2026-09-23",
        "end_date": "2026-09-30"
    }
    res = client.post("/allocation/approve", json=approve_payload, headers=headers)
    assert res.status_code == 200, f"Approve allocation failed: {res.text}"
    print(f"  [OK] {res.json()['message']}")

    # Verify DB assignment and Audit Log
    db = SessionLocal()
    try:
        task = db.query(Task).filter(Task.task_id == "TSK-001").first()
        assert task.assigned_employee_id == top_candidate["employee_id"], "Task assignment not updated in DB!"
        
        audit_entry = db.query(AuditLog).filter(
            AuditLog.target_entity == "task",
            AuditLog.target_id == "TSK-001",
            AuditLog.action_type == "ALLOCATION_APPROVED"
        ).first()
        assert audit_entry is not None, "Audit log entry not written!"
        print(f"  [OK] Audit log verified: Log ID {audit_entry.log_id}, Action: {audit_entry.action_type}, Actor: {audit_entry.actor_id}")
    finally:
        db.close()

    # 5. Testing Decision Compliance (Justification Note requirement)
    print("\n[STEP 5] Testing Compliance Rule (Justification requirement)...")
    db = SessionLocal()
    try:
        flagged_dec = Decision(
            type="compensation",
            status="pending",
            target_entity="employee",
            target_id="EMP-005",
            proposal_data={"recommended_adjustment": "-5%"},
            requires_justification=True
        )
        db.add(flagged_dec)
        db.commit()
        db.refresh(flagged_dec)
        flagged_id = flagged_dec.decision_id
    finally:
        db.close()

    # Attempt approve WITHOUT justification -> MUST return 400 Bad Request
    res = client.post(f"/decisions/{flagged_id}/approve", json={"justification_note": ""}, headers=headers)
    assert res.status_code == 400, f"Expected 400 when missing justification note, got {res.status_code}"
    print(f"  [OK] Properly blocked with 400: '{res.json()['detail']}'")

    # Attempt approve WITH justification -> MUST succeed
    res = client.post(f"/decisions/{flagged_id}/approve", json={"justification_note": "Performance metrics reviewed and approved by management board"}, headers=headers)
    assert res.status_code == 200, f"Approval with justification note failed: {res.text}"
    assert res.json()["status"] == "approved"
    print(f"  [OK] Successfully approved decision with valid justification note.")

    # 6. Task completion & backlog
    print("\n[STEP 6] Testing Task Completion and Backlog...")
    res = client.put("/tasks/TSK-001/complete", headers=headers)
    assert res.status_code == 200, f"Task completion failed: {res.text}"
    assert res.json()["status"] == "done"
    print(f"  [OK] Task TSK-001 marked as done.")

    # List tasks for Priya
    res = client.get(f"/tasks?employee_id={top_candidate['employee_id']}", headers=headers)
    assert res.status_code == 200
    print(f"  [OK] /tasks?employee_id={top_candidate['employee_id']} returned {len(res.json())} pending tasks.")

    print("\n================== ALL 6 TESTS PASSED FLAWLESSLY! ==================\n")

if __name__ == "__main__":
    run_tests()
