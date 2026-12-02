import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, Float, Boolean, Text, DateTime, ForeignKey, JSON
from app.database import Base

class Decision(Base):
    __tablename__ = "decisions"

    decision_id = Column(String(50), primary_key=True, default=lambda: f"dec_{uuid.uuid4().hex[:10]}")
    type = Column(String(50), nullable=False, default="resourcing")  # resourcing, compensation, invoice, scope
    status = Column(String(50), default="pending")  # pending, approved, rejected
    target_entity = Column(String(50), nullable=True)  # e.g., task, employee, invoice
    target_id = Column(String(50), nullable=True)
    proposal_data = Column(JSON, default=dict)
    requires_justification = Column(Boolean, default=False)
    justification_note = Column(Text, nullable=True)
    actor_id = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class ScoreHistory(Base):
    __tablename__ = "score_history"

    history_id = Column(Integer, primary_key=True, autoincrement=True)
    employee_id = Column(String(50), ForeignKey("employees.employee_id"), nullable=False)
    score = Column(Float, nullable=False)
    computed_date = Column(DateTime, default=datetime.utcnow)
    breakdown_json = Column(JSON, default=dict)

class Setting(Base):
    __tablename__ = "settings"

    key = Column(String(100), primary_key=True)
    value = Column(JSON, nullable=False)
    updated_by = Column(String(50), nullable=True)
    updated_date = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
