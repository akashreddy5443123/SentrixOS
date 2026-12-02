from datetime import datetime
from typing import Optional, Any
from pydantic import BaseModel

class AuditLogResponse(BaseModel):
    log_id: int
    actor_id: str
    action_type: str
    target_entity: str
    target_id: str
    before_value: Optional[Any] = None
    after_value: Optional[Any] = None
    justification_note: Optional[str] = None
    timestamp: datetime

    class Config:
        from_attributes = True
