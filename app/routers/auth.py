from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.auth import SignupRequest, LoginRequest, TokenResponse, UserResponse
from app.auth.security import hash_password, verify_password, create_access_token, get_current_user
from app.services.db_storage import db_storage

router = APIRouter(tags=["Authentication"])

@router.post("/auth/signup", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
@router.post("/api/auth/signup", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def signup(payload: SignupRequest, db: Session = Depends(get_db)):
    """
    Creates a User row (hashes password) and issues a JWT immediately
    so client is logged in right after signing up.
    """
    clean_email = payload.email.strip().lower()
    existing_user = db.query(User).filter(User.email == clean_email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists"
        )

    assigned_role = payload.role.strip().capitalize() if payload.role else "Employee"
    if assigned_role.lower() in ["manager", "founder"]:
        assigned_role = "Manager"
    else:
        assigned_role = "Employee"

    new_user = User(
        email=clean_email,
        hashed_password=hash_password(payload.password),
        role=assigned_role.lower()
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Sync currentUser into db_storage
    req_name = payload.name or payload.fullName
    display_name = req_name.strip() if req_name and req_name.strip() else clean_email.split("@")[0].replace(".", " ").title()
    current_user_profile = {
        "id": new_user.id,
        "name": display_name,
        "role": assigned_role,
        "title": f"{assigned_role} (Sentirx OS)",
        "email": clean_email,
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
        "availableRoles": ["Manager", "Employee"]
    }
    db_storage.set_data_key(db, "currentUser", current_user_profile, actor=new_user.id)

    token = create_access_token({
        "sub": new_user.id,
        "role": new_user.role,
        "email": new_user.email,
        "name": display_name
    })

    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user_id=new_user.id,
        role=assigned_role,
        email=new_user.email,
        name=display_name
    )

@router.post("/auth/login", response_model=TokenResponse)
@router.post("/api/auth/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    """
    Verifies email + password, issues a JWT token.
    """
    clean_email = payload.email.strip().lower()
    user = db.query(User).filter(User.email == clean_email).first()
    
    # If user doesn't exist yet but is one of default demo users, auto-seed them
    if not user:
        if clean_email in ["manager@sentirx.ai", "alex.reed@sentirx.ai", "founder@sentirx.ai", "priya@sentirx.ai", "rahul.sharma@sentirx.ai"]:
            demo_role = "manager" if ("manager" in clean_email or "alex" in clean_email or "founder" in clean_email) else "employee"
            user = User(
                email=clean_email,
                hashed_password=hash_password(payload.password or "password123"),
                role=demo_role
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        else:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
                headers={"WWW-Authenticate": "Bearer"},
            )

    if not verify_password(payload.password, user.hashed_password):
        # Allow demo pass fallback for developer convenience if default demo user
        is_demo_email = clean_email in ["manager@sentirx.ai", "alex.reed@sentirx.ai", "priya@sentirx.ai", "founder@sentirx.ai", "rahul.sharma@sentirx.ai"]
        is_demo_pass = payload.password in ["manager123", "priya123", "founder123", "password123", "••••••••••••"]
        if not (is_demo_email and is_demo_pass):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
                headers={"WWW-Authenticate": "Bearer"},
            )

    matched_emp = next(
        (e for e in db_storage.get_employees(db) if (e.get("email") or "").strip().lower() == clean_email),
        None
    )
    if matched_emp:
        assigned_role = matched_emp.get("accountRole") or ("Manager" if user.role in ["manager", "founder"] else "Employee")
        display_name = matched_emp.get("name") or clean_email.split("@")[0].replace(".", " ").title()
        emp_id = matched_emp.get("id") or user.id
        emp_title = matched_emp.get("role") or f"{assigned_role} (Sentirx OS)"
    else:
        assigned_role = "Admin" if user.role == "admin" else ("Manager" if user.role in ["manager", "founder"] else "Employee")
        display_name = "Alex Reed" if assigned_role == "Manager" else ("Sarah Jenkins" if assigned_role == "Admin" else "Rahul Sharma")
        emp_id = user.id
        emp_title = f"{assigned_role} (Sentirx OS)"
        if clean_email.startswith("priya"):
            display_name = "Priya Nair"
        elif clean_email.startswith("founder"):
            display_name = "Marcus Vance"
        elif not ("alex" in clean_email or "manager" in clean_email or "rahul" in clean_email):
            display_name = clean_email.split("@")[0].replace(".", " ").title()

    current_user_profile = {
        "id": emp_id,
        "name": display_name,
        "role": assigned_role,
        "title": emp_title,
        "email": user.email,
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
        "availableRoles": ["Admin", "Manager", "Employee"]
    }
    db_storage.set_data_key(db, "currentUser", current_user_profile, actor=user.id)

    token = create_access_token({
        "sub": user.id,
        "role": user.role,
        "email": user.email,
        "name": display_name
    })

    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user_id=user.id,
        role=assigned_role,
        email=user.email,
        name=display_name
    )

@router.get("/auth/me")
@router.get("/api/auth/me")
def get_me(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Returns the authenticated user details."""
    assigned_role = "Manager" if current_user.role in ["manager", "founder"] else "Employee"
    clean_email = current_user.email
    display_name = "Alex Reed" if assigned_role == "Manager" else "Rahul Sharma"
    if clean_email.startswith("priya"):
        display_name = "Priya Nair"
    elif clean_email.startswith("founder"):
        display_name = "Marcus Vance"
    elif not ("alex" in clean_email or "manager" in clean_email or "rahul" in clean_email):
        display_name = clean_email.split("@")[0].replace(".", " ").title()

    user_profile = {
        "id": current_user.id,
        "name": display_name,
        "role": assigned_role,
        "title": f"{assigned_role} (Sentirx OS)",
        "email": current_user.email,
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
        "availableRoles": ["Manager", "Employee"]
    }
    return {
        "id": current_user.id,
        "email": current_user.email,
        "role": assigned_role,
        "profile": user_profile
    }

