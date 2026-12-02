from sqlalchemy import Column, String, Integer, Float, Date, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.database import Base

class Client(Base):
    __tablename__ = "clients"

    client_id = Column(String(50), primary_key=True)
    name = Column(String(150), nullable=False)
    health_score = Column(Float, default=95.0)
    escalation_count = Column(Integer, default=0)

    projects = relationship("Project", back_populates="client")

class Project(Base):
    __tablename__ = "projects"

    project_id = Column(String(50), primary_key=True)
    name = Column(String(150), nullable=False)
    status = Column(String(50), default="in_progress")  # planned, in_progress, completed, paused
    start_date = Column(Date, nullable=True)
    deadline = Column(Date, nullable=True)
    client_id = Column(String(50), ForeignKey("clients.client_id"), nullable=True)

    client = relationship("Client", back_populates="projects")
    tasks = relationship("Task", back_populates="project", cascade="all, delete-orphan")
    allocations = relationship("Allocation", back_populates="project")

class Task(Base):
    __tablename__ = "tasks"

    task_id = Column(String(50), primary_key=True)
    project_id = Column(String(50), ForeignKey("projects.project_id"), nullable=False)
    name = Column(String(200), nullable=True)
    required_skills = Column(JSON, default=list)  # list of strings, e.g. ["python", "fastapi"]
    required_hours = Column(Float, default=16.0)
    assigned_employee_id = Column(String(50), ForeignKey("employees.employee_id"), nullable=True)
    status = Column(String(50), default="todo")  # todo, in_progress, done, blocked
    priority = Column(String(50), default="Medium")  # High, Medium, Low
    deadline = Column(Date, nullable=True)
    blocked_by = Column(JSON, default=list)  # list of prerequisite task_ids
    expected_start_date = Column(Date, nullable=True)

    project = relationship("Project", back_populates="tasks")
    assigned_employee = relationship("Employee")

class Allocation(Base):
    __tablename__ = "allocations"

    allocation_id = Column(Integer, primary_key=True, autoincrement=True)
    employee_id = Column(String(50), ForeignKey("employees.employee_id"), nullable=False)
    project_id = Column(String(50), ForeignKey("projects.project_id"), nullable=True)
    task_id = Column(String(50), ForeignKey("tasks.task_id"), nullable=True)
    allocation_pct = Column(Float, default=100.0)  # e.g. 50.0 for 50%, or 100.0
    start_date = Column(Date, nullable=True)
    end_date = Column(Date, nullable=True)

    employee = relationship("Employee", back_populates="allocations")
    project = relationship("Project", back_populates="allocations")
    task = relationship("Task")
