from app.routers.auth import router as auth_router
from app.routers.employees import router as employees_router
from app.routers.projects import router as projects_router
from app.routers.allocation import router as allocation_router
from app.routers.decisions import router as decisions_router

__all__ = [
    "auth_router",
    "employees_router",
    "projects_router",
    "allocation_router",
    "decisions_router"
]
