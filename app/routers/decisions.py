from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.scoring import Decision
from app.models.user import User
from app.schemas.decision import DecisionResponse, DecisionActionRequest
from app.auth.security import get_current_user
from app.auth.permissions import require_role
from app.services.audit import log_action

router = APIRouter(prefix="/decisions", tags=["Decision Inbox"])

@router.get("", response_model=List[DecisionResponse])
def list_decisions(
    status: Optional[str] = "pending",
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Lists decisions by status (defaults to 'pending') — powers the Decision Inbox.
    Manager/founder only.
    """
    query = db.query(Decision)
    if status:
        query = query.filter(Decision.status == status.strip().lower())
    return query.order_by(Decision.created_at.desc()).all()

@router.post("/{decision_id}/approve", response_model=DecisionResponse)
def approve_decision(
    decision_id: str,
    payload: Optional[DecisionActionRequest] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Approves a decision.
    Blocks with a 400 if requires_justification is True and no justification note was provided.
    Calls log_action().
    """
    decision = db.query(Decision).filter(Decision.decision_id == decision_id).first()
    if not decision:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Decision '{decision_id}' not found"
        )

    note = payload.justification_note.strip() if (payload and payload.justification_note) else None

    # Compliance rule: check if justification is required
    if decision.requires_justification and not note:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Compliance requirement: A justification note is mandatory for this decision."
        )

    before_val = {"status": decision.status}
    decision.status = "approved"
    decision.justification_note = note
    decision.actor_id = current_user.id
    db.commit()
    db.refresh(decision)

    log_action(
        db=db,
        actor_id=current_user.id,
        action_type="DECISION_APPROVED",
        target_entity="decision",
        target_id=decision.decision_id,
        before_value=before_val,
        after_value={"status": "approved", "justification_note": note},
        justification_note=note
    )

    return decision

@router.post("/{decision_id}/reject", response_model=DecisionResponse)
def reject_decision(
    decision_id: str,
    payload: Optional[DecisionActionRequest] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("manager", "founder"))
):
    """
    Rejects a decision.
    Enforces justification requirement if configured on the decision.
    Calls log_action().
    """
    decision = db.query(Decision).filter(Decision.decision_id == decision_id).first()
    if not decision:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Decision '{decision_id}' not found"
        )

    note = payload.justification_note.strip() if (payload and payload.justification_note) else None

    if decision.requires_justification and not note:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Compliance requirement: A justification note is mandatory for rejecting this decision."
        )

    before_val = {"status": decision.status}
    decision.status = "rejected"
    decision.justification_note = note
    decision.actor_id = current_user.id
    db.commit()
    db.refresh(decision)

    log_action(
        db=db,
        actor_id=current_user.id,
        action_type="DECISION_REJECTED",
        target_entity="decision",
        target_id=decision.decision_id,
        before_value=before_val,
        after_value={"status": "rejected", "justification_note": note},
        justification_note=note
    )

    return decision
