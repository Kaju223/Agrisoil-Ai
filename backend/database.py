
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from urllib.parse import quote_plus

# PostgreSQL Configuration
DB_USER = "postgres"
DB_PASSWORD = quote_plus("Kajal123")
DB_HOST = "localhost"
DB_PORT = "5432"
DB_NAME = "agrisoil_db"

# Database URL
DATABASE_URL = (
    f"postgresql+psycopg://{DB_USER}:{DB_PASSWORD}"
    f"@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)

# Create Database Engine
engine = create_engine(
    DATABASE_URL,
    echo=True,
    pool_pre_ping=True
)

# Create Database Session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class for database models
Base = declarative_base()


# Database Connection Dependency
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
