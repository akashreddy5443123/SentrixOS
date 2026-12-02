from typing import Optional, Any
from sqlalchemy.orm import Session
from app.models.ops import AuditLog

def log_action(
    db: Session,
    actor_id: str,
    action_type: str,
    target_entity: str,
    target_id: str,
    before_value: Optional[Any] = None,
    after_value: Optional[Any] = None,
    justification_note: Optional[str] = None
) -> AuditLog:
    """
    Writes one row to audit_log.
    Called from allocation.approve_allocation() and both decisions.approve_decision()/reject_decision()
    — every state-changing action in the system calls this.
    """
    log_entry = AuditLog(
        actor_id=str(actor_id),
        action_type=action_type,
        target_entity=target_entity,
        target_id=str(target_id),
        before_value=before_value,
        after_value=after_value,
        justification_note=justification_note
    )
    db.add(log_entry)
    db.commit()
    db.refresh(log_entry)
    return log_entry
