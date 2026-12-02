"""
Sentirx OS — Unified API & Application Server
Runs the production-ready FastAPI backend backed by PostgreSQL / Supabase / SQLite,
complete with Auth, Optimization Engine, Decision Inbox, and Frontend static mounting.
"""

import os
import uvicorn
from app.main import app

if __name__ == "__main__":
    print("[STARTUP] Starting Sentirx OS Server on http://127.0.0.1:8000 ...")
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
