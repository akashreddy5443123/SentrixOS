import os
from datetime import datetime
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.database import Base, engine
from app.routers.auth import router as auth_router
from app.routers.employees import router as employees_router
from app.routers.projects import router as projects_router
from app.routers.allocation import router as allocation_router
from app.routers.decisions import router as decisions_router
from app.routers.frontend_api import router as frontend_api_router

# Dev-only convenience table creation (switch to Alembic migrations for production)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Sentirx OS — Backend API",
    description="Real, runnable FastAPI code for the Phase 1 / 50%-milestone slice: Auth, Employees, Resource Optimization Engine, Tasks Backlog, Decision Inbox, and Audit Log.",
    version="0.1.0"
)

# CORS configuration (wide open for local frontend development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_no_cache_headers(request: Request, call_next):
    response = await call_next(request)
    # Always disable caching for frontend html and js files during active iteration
    path = request.url.path
    if path == "/" or path.endswith(".html") or path.startswith("/js/") or path.startswith("/css/"):
        response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate, max-age=0"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"
    return response

# Core Phase 1 Routers
app.include_router(auth_router)
app.include_router(employees_router)
app.include_router(projects_router)
app.include_router(allocation_router)
app.include_router(decisions_router)

# Compatibility API for Frontend SPA
app.include_router(frontend_api_router)

@app.get("/health", tags=["Health"])
def health():
    """Trivial liveness check, useful for deployment/monitoring setups."""
    return {
        "status": "healthy",
        "service": "sentirx-backend",
        "timestamp": datetime.utcnow().isoformat()
    }

# Mount static files for the Frontend UI
public_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public")
if os.path.exists(public_dir):
    app.mount("/", StaticFiles(directory=public_dir, html=True), name="static")

