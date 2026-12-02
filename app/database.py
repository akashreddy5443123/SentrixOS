import logging
from typing import Generator
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker, Session
from app.config import settings

logger = logging.getLogger("sentirx.database")

Base = declarative_base()

def init_engine():
    db_url = settings.DATABASE_URL
    connect_args = {}
    engine_kwargs = {"echo": False}

    if db_url.startswith("sqlite"):
        connect_args["check_same_thread"] = False
    elif db_url.startswith("postgresql"):
        # Supabase PostgreSQL requires pre-ping and connection pooling
        engine_kwargs["pool_pre_ping"] = True
        engine_kwargs["pool_recycle"] = 300
        engine_kwargs["pool_size"] = 10
        engine_kwargs["max_overflow"] = 20

    try:
        eng = create_engine(db_url, connect_args=connect_args, **engine_kwargs)
        # Test connection
        with eng.connect() as conn:
            pass
        return eng
    except Exception as e:
        if db_url.startswith("postgresql"):
            logger.warning(
                f"[DATABASE] Could not connect to PostgreSQL ({e}). "
                f"Falling back to local SQLite 'sqlite:///./sentirx.db' for continuous availability."
            )
            eng = create_engine("sqlite:///./sentirx.db", connect_args={"check_same_thread": False}, echo=False)
            return eng
        raise e

engine = init_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db() -> Generator[Session, None, None]:
    """FastAPI dependency: opens a database session per request and closes it after."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

