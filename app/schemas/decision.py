from datetime import datetime
from typing import Optional, Any, Dict
from pydantic import BaseModel

class DecisionResponse(BaseModel):
    decision_id: str
    type: str
    status: str
    target_entity: Optional[str]
    target_id: Optional[str]
    proposal_data: Dict[str, Any]
    requires_justification: bool
    justification_note: Optional[str]
    actor_id: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class DecisionActionRequest(BaseModel):
    justification_note: Optional[str] = None
