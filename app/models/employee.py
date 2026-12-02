from sqlalchemy import Column, String, Integer, Float, Date, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Employee(Base):
    __tablename__ = "employees"

    employee_id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    role = Column(String(100), nullable=False)
    capacity_hours = Column(Float, default=40.0)
    performance_score = Column(Float, default=4.5)
    attrition_risk = Column(String(50), default="low")  # low, medium, high
    joining_date = Column(Date, nullable=True)
    last_active_date = Column(Date, nullable=True)

    # Performance & scoring additions
    overall_score = Column(Float, nullable=True)
    score_last_computed = Column(DateTime, nullable=True)
    salary_recommendation = Column(String(100), nullable=True)
    recommendation_status = Column(String(50), default="pending")

    # Morale & gamification additions
    stars = Column(Integer, default=0)
    monthly_points = Column(Integer, default=0)
    avatar = Column(String(255), nullable=True)

    # Relationships
    skills = relationship("EmployeeSkill", back_populates="employee", cascade="all, delete-orphan", lazy="joined")
    leaves = relationship("LeaveCalendar", back_populates="employee", cascade="all, delete-orphan", lazy="joined")
    allocations = relationship("Allocation", back_populates="employee")

class EmployeeSkill(Base):
    __tablename__ = "employee_skills"

    id = Column(Integer, primary_key=True, autoincrement=True)
    employee_id = Column(String(50), ForeignKey("employees.employee_id"), nullable=False)
    skill = Column(String(100), nullable=False, index=True)
    proficiency = Column(Float, default=3.0)  # 1.0 to 5.0
    years_exp = Column(Float, default=1.0)
    last_used_date = Column(Date, nullable=True)

    employee = relationship("Employee", back_populates="skills")

class LeaveCalendar(Base):
    __tablename__ = "leave_calendar"

    leave_id = Column(Integer, primary_key=True, autoincrement=True)
    employee_id = Column(String(50), ForeignKey("employees.employee_id"), nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    type = Column(String(50), default="Annual")  # Annual, Sick, Personal, Holiday

    employee = relationship("Employee", back_populates="leaves")
