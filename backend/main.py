import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from . import models  # noqa: F401 – ensures models are registered before create_all
from .routers import auth, assets, allocations, bookings, maintenance

# ─── Create all DB tables ──────────────────────────────────────────────────────
Base.metadata.create_all(bind=engine)

# ─── App setup ────────────────────────────────────────────────────────────────
app = FastAPI(
    title="AssetFlow API",
    description="Asset management system API",
    version="1.0.0",
)

# CORS – allow the Vite dev server and production frontend
origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Include routers ──────────────────────────────────────────────────────────
app.include_router(auth.router)
app.include_router(assets.router)
app.include_router(allocations.router)
app.include_router(bookings.router)
app.include_router(maintenance.router)


@app.get("/")
def root():
    return {"message": "AssetFlow API is running", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "ok"}
