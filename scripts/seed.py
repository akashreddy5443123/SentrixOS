import os
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from datetime import date, datetime
from app.database import Base, engine, SessionLocal
from app.models.user import User
from app.models.employee import Employee, EmployeeSkill, LeaveCalendar
from app.models.project import Client, Project, Task, Allocation
from app.models.scoring import Decision
from app.auth.security import hash_password

def seed_database():
    print("[INFO] Re-creating tables...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        print("[INFO] Seeding Users...")
        # 1. Users
        manager_user = User(
            id="usr_mgr_01",
            email="manager@sentirx.ai",
            hashed_password=hash_password("manager123"),
            role="manager"
        )
        founder_user = User(
            id="usr_fnd_01",
            email="founder@sentirx.ai",
            hashed_password=hash_password("founder123"),
            role="founder"
        )
        priya_user = User(
            id="usr_priya_01",
            email="priya@sentirx.ai",
            hashed_password=hash_password("priya123"),
            role="employee"
        )
        db.add_all([manager_user, founder_user, priya_user])
        db.flush()

        print("[INFO] Seeding 8 Employees...")
        # 2. Employees

        # 1. Priya Nair — Senior Fullstack Developer (Ranks #1 for Python/FastAPI)
        priya = Employee(
            employee_id="EMP-002",
            name="Priya Nair",
            role="Senior Fullstack Developer",
            capacity_hours=40.0,
            performance_score=4.9,
            attrition_risk="low",
            stars=14,
            monthly_points=1400,
            joining_date=date(2023, 3, 15)
        )
        db.add(priya)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=priya.employee_id, skill="python", proficiency=5.0, years_exp=6.0),
            EmployeeSkill(employee_id=priya.employee_id, skill="fastapi", proficiency=5.0, years_exp=4.0),
            EmployeeSkill(employee_id=priya.employee_id, skill="react", proficiency=4.5, years_exp=4.0),
            EmployeeSkill(employee_id=priya.employee_id, skill="docker", proficiency=4.0, years_exp=3.0)
        ])

        # 2. Rahul Sharma — Lead Architect (On leave Sept 22 - Sept 29 -> Stage 1 hard filter rejects during this window)
        rahul = Employee(
            employee_id="EMP-001",
            name="Rahul Sharma",
            role="Lead Architect",
            capacity_hours=40.0,
            performance_score=4.7,
            attrition_risk="medium",
            stars=8,
            monthly_points=800,
            joining_date=date(2022, 1, 10)
        )
        db.add(rahul)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=rahul.employee_id, skill="python", proficiency=5.0, years_exp=7.0),
            EmployeeSkill(employee_id=rahul.employee_id, skill="fastapi", proficiency=4.5, years_exp=3.5),
            EmployeeSkill(employee_id=rahul.employee_id, skill="system architecture", proficiency=5.0, years_exp=8.0)
        ])
        db.add(LeaveCalendar(
            employee_id=rahul.employee_id,
            start_date=date(2026, 9, 22),
            end_date=date(2026, 9, 29),
            type="Annual Leave"
        ))

        # 3. Anu Deshmukh — ML & Backend Engineer (Has 30 hrs committed, leaving only 10 hrs free < 16 required)
        anu = Employee(
            employee_id="EMP-005",
            name="Anu Deshmukh",
            role="ML & Backend Engineer",
            capacity_hours=40.0,
            performance_score=4.6,
            attrition_risk="low",
            stars=11,
            monthly_points=1100,
            joining_date=date(2023, 8, 1)
        )
        db.add(anu)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=anu.employee_id, skill="python", proficiency=4.5, years_exp=4.0),
            EmployeeSkill(employee_id=anu.employee_id, skill="fastapi", proficiency=3.5, years_exp=2.0),
            EmployeeSkill(employee_id=anu.employee_id, skill="pytorch", proficiency=5.0, years_exp=4.0)
        ])

        # 4. Vikram Rao — Senior Frontend Engineer (Missing Python/FastAPI -> Hard filter rejects)
        vikram = Employee(
            employee_id="EMP-004",
            name="Vikram Rao",
            role="Senior Frontend Engineer",
            capacity_hours=40.0,
            performance_score=4.5,
            attrition_risk="low",
            stars=6,
            monthly_points=600,
            joining_date=date(2023, 6, 20)
        )
        db.add(vikram)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=vikram.employee_id, skill="react", proficiency=5.0, years_exp=5.0),
            EmployeeSkill(employee_id=vikram.employee_id, skill="typescript", proficiency=5.0, years_exp=4.0),
            EmployeeSkill(employee_id=vikram.employee_id, skill="next.js", proficiency=4.5, years_exp=3.0)
        ])

        # 5. Sarah Jenkins — Fullstack Engineer (Has python/fastapi at prof 3.5, performance 4.2 -> Ranks lower than Priya)
        sarah = Employee(
            employee_id="EMP-007",
            name="Sarah Jenkins",
            role="Fullstack Engineer",
            capacity_hours=40.0,
            performance_score=4.2,
            attrition_risk="low",
            stars=5,
            monthly_points=500,
            joining_date=date(2024, 2, 15)
        )
        db.add(sarah)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=sarah.employee_id, skill="python", proficiency=3.5, years_exp=2.5),
            EmployeeSkill(employee_id=sarah.employee_id, skill="fastapi", proficiency=3.0, years_exp=2.0),
            EmployeeSkill(employee_id=sarah.employee_id, skill="react", proficiency=4.0, years_exp=3.0)
        ])

        # 6. Kavita Patel — QA Automation Engineer
        kavita = Employee(
            employee_id="EMP-006",
            name="Kavita Patel",
            role="QA Automation Engineer",
            capacity_hours=40.0,
            performance_score=4.4,
            attrition_risk="low",
            stars=7,
            monthly_points=700,
            joining_date=date(2023, 11, 1)
        )
        db.add(kavita)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=kavita.employee_id, skill="playwright", proficiency=5.0, years_exp=3.0),
            EmployeeSkill(employee_id=kavita.employee_id, skill="python", proficiency=3.5, years_exp=2.0),
            EmployeeSkill(employee_id=kavita.employee_id, skill="ci/cd", proficiency=4.0, years_exp=3.0)
        ])

        # 7. Amit Verma — Cloud & DevOps Engineer
        amit = Employee(
            employee_id="EMP-003",
            name="Amit Verma",
            role="Cloud & DevOps Engineer",
            capacity_hours=40.0,
            performance_score=4.8,
            attrition_risk="low",
            stars=10,
            monthly_points=1000,
            joining_date=date(2022, 9, 1)
        )
        db.add(amit)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=amit.employee_id, skill="aws", proficiency=5.0, years_exp=5.0),
            EmployeeSkill(employee_id=amit.employee_id, skill="kubernetes", proficiency=4.5, years_exp=4.0),
            EmployeeSkill(employee_id=amit.employee_id, skill="terraform", proficiency=5.0, years_exp=4.0),
            EmployeeSkill(employee_id=amit.employee_id, skill="docker", proficiency=5.0, years_exp=5.0)
        ])

        # 8. Elena Rostova — UI/UX & Design Systems Engineer
        elena = Employee(
            employee_id="EMP-008",
            name="Elena Rostova",
            role="UI/UX & Design Systems Engineer",
            capacity_hours=40.0,
            performance_score=4.6,
            attrition_risk="low",
            stars=9,
            monthly_points=900,
            joining_date=date(2023, 4, 10)
        )
        db.add(elena)
        db.flush()
        db.add_all([
            EmployeeSkill(employee_id=elena.employee_id, skill="figma", proficiency=5.0, years_exp=5.0),
            EmployeeSkill(employee_id=elena.employee_id, skill="design systems", proficiency=5.0, years_exp=4.0),
            EmployeeSkill(employee_id=elena.employee_id, skill="css", proficiency=5.0, years_exp=5.0)
        ])

        print("[INFO] Seeding Client, Project, and Tasks...")
        # 3. Client
        client = Client(
            client_id="CLI-001",
            name="ABC Roasting Co",
            health_score=94.0,
            escalation_count=0
        )
        db.add(client)
        db.flush()

        # 4. Project
        project = Project(
            project_id="PRJ-001",
            name="Coffee Subscription Platform",
            status="in_progress",
            start_date=date(2026, 9, 1),
            deadline=date(2026, 10, 31),
            client_id=client.client_id
        )
        db.add(project)
        db.flush()

        # 5. Tasks
        task1 = Task(
            task_id="TSK-001",
            project_id=project.project_id,
            name="Auth & User Management Microservice",
            required_skills=["python", "fastapi"],
            required_hours=16.0,
            status="todo",
            priority="High",
            deadline=date(2026, 9, 30),
            blocked_by=[]
        )
        task2 = Task(
            task_id="TSK-002",
            project_id=project.project_id,
            name="Payment Gateway & Recurring Billing",
            required_skills=["python", "fastapi"],
            required_hours=24.0,
            status="todo",
            priority="Medium",
            deadline=date(2026, 10, 15),
            blocked_by=["TSK-001"]
        )
        db.add_all([task1, task2])

        # Commit existing heavy allocation for Anu to test capacity limit
        anu_allocation = Allocation(
            employee_id=anu.employee_id,
            project_id=project.project_id,
            task_id=None,
            allocation_pct=75.0,  # 30 hours out of 40 hours committed
            start_date=date(2026, 9, 20),
            end_date=date(2026, 10, 5)
        )
        db.add(anu_allocation)

        db.commit()
        print("[SUCCESS] Seed completed successfully!")
        print("   - 3 Users (manager@sentirx.ai, founder@sentirx.ai, priya@sentirx.ai)")
        print("   - 8 Employees (Priya Nair, Rahul Sharma, Anu Deshmukh, etc.)")
        print("   - 1 Client ('ABC Roasting Co')")
        print("   - 1 Project ('Coffee Subscription Platform')")
        print("   - 2 Tasks ('TSK-001' Auth, 'TSK-002' Payments)")

    except Exception as e:
        db.rollback()
        print(f"[ERROR] Error during seed: {e}")
        raise e
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
