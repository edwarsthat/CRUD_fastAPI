from fastapi import FastAPI
from app.routes import health, users
from app.config.database import engine, Base

app = FastAPI()
app.include_router(health.router)
app.include_router(users.router)

Base.metadata.create_all(bind=engine)