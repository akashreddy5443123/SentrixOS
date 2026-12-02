from datetime import datetime
from sqlalchemy import Column, String, Integer, Text, DateTime, JSON
from app.database import Base

class AuditLog(Base):
    __tablename__ = "audit_log"

    log_id = Column(Integer, primary_key=True, autoincrement=True)
    actor_id = Column(String(50), nullable=False)
    action_type = Column(String(100), nullable=False)
    target_entity = Column(String(50), nullable=False)
    target_id = Column(String(50), nullable=False)
    before_value = Column(JSON, nullable=True)
    after_value = Column(JSON, nullable=True)
    justification_note = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
