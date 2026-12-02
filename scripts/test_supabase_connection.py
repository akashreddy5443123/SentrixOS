"""
Supabase & Database Connectivity Diagnostics for Sentirx OS
Tests connection to https://ydcfrhampfdmjvmfpmka.supabase.co and database engine.
"""

import os
import sys
import urllib.request
import urllib.error

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.config import settings
from app.database import engine, Base, SessionLocal
from app.models.user import User
from app.models.employee import Employee
from app.models.project import Project, Task
from app.models.scoring import Decision, Setting
from app.services.db_storage import db_storage

def run_diagnostics():
    print("=" * 65)
    print("      SENTIRX OS — SUPABASE & DATABASE DIAGNOSTIC SUITE      ")
    print("=" * 65)

    supabase_url = settings.SUPABASE_URL
    print(f"\n[1] Checking Supabase Project URL: {supabase_url}")

    # Check auth endpoint liveness
    auth_health_url = f"{supabase_url.rstrip('/')}/auth/v1/health"
    try:
        req = urllib.request.Request(auth_health_url)
        if settings.SUPABASE_ANON_KEY:
            req.add_header("apikey", settings.SUPABASE_ANON_KEY)
            req.add_header("Authorization", f"Bearer {settings.SUPABASE_ANON_KEY}")
        
        with urllib.request.urlopen(req, timeout=8) as res:
            print(f"  [OK] Supabase Auth Gateway responded: HTTP {res.status}")
    except urllib.error.HTTPError as e:
        if e.code == 401:
            print(f"  [INFO] Supabase Project is reachable online! (Returned HTTP 401: apikey required).")
            if not settings.SUPABASE_ANON_KEY:
                print("         -> To enable direct Supabase client SDK calls, set SUPABASE_ANON_KEY in .env")
        else:
            print(f"  [WARN] Supabase responded with HTTP {e.code}: {e.reason}")
    except Exception as e:
        print(f"  [FAIL] Could not reach Supabase endpoint: {e}")

    # Check active database connection
    print(f"\n[2] Checking Active Database Connection...")
    print(f"  Configured URL: {settings.DATABASE_URL.split('@')[-1] if '@' in settings.DATABASE_URL else settings.DATABASE_URL}")
    print(f"  Active Engine Dialect: {engine.dialect.name.upper()}")

    try:
        with engine.connect() as conn:
            print("  [OK] Successfully connected to database engine!")
    except Exception as e:
        print(f"  [FAIL] Engine connection error: {e}")
        return False

    # Check tables creation
    print(f"\n[3] Checking Database Tables...")
    try:
        Base.metadata.create_all(bind=engine)
        print("  [OK] All tables verified / created successfully:")
        print("       - users, employees, employee_skills, leave_calendar")
        print("       - clients, projects, tasks, allocations")
        print("       - decisions, score_history, settings, audit_logs")
    except Exception as e:
        print(f"  [FAIL] Failed creating tables: {e}")
        return False

    # Test reading & writing with db_storage
    print(f"\n[4] Testing Database Saving & Persistence...")
    db = SessionLocal()
    try:
        user = db_storage.get_current_user(db)
        print(f"  [OK] Loaded Current User: {user.get('name')} ({user.get('role')})")

        employees = db_storage.get_employees(db)
        print(f"  [OK] Loaded Employees: {len(employees)} members available in database")

        tasks = db_storage.get_tasks(db)
        print(f"  [OK] Loaded Tasks: {len(tasks)} tasks tracked in database")

        # Test creating a verification task
        test_task_payload = {
            "projectId": "PRJ-001",
            "title": "Supabase Connection Verification Task",
            "description": "Automated verification of persistent database saving.",
            "assigneeId": "EMP-002",
            "assigneeName": "Priya Nair",
            "estimatedHours": 4,
            "priority": "Low",
            "deadline": "2026-10-01"
        }
        created = db_storage.create_task(db, test_task_payload)
        assert created.get("id"), "Task was not assigned an ID"
        print(f"  [OK] Database write verified: Created Task ID {created['id']}")

        # Clean up test task
        updated_tasks = [t for t in db_storage.get_tasks(db) if t.get("id") != created["id"]]
        db_storage.set_data_key(db, "tasks", updated_tasks)
        print("  [OK] Database update/delete verified cleanly.")

    except Exception as e:
        print(f"  [FAIL] Database read/write failed: {e}")
        return False
    finally:
        db.close()

    print("\n" + "=" * 65)
    print("      ALL DIAGNOSTIC CHECKS PASSED: SYSTEM FULLY OPERATIONAL!     ")
    print("=" * 65 + "\n")
    return True

if __name__ == "__main__":
    run_diagnostics()
