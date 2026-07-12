from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.core.errors import AppError, app_error_handler, unhandled_exception_handler
# from app.routers import auth, assets, allocations, bookings, maintenance, audit

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Setup on startup
    yield
    # Cleanup on shutdown

app = FastAPI(
    title="AssetFlow API",
    description="Enterprise Asset & Resource Management System",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], # Known frontend origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Exception handlers
app.add_exception_handler(AppError, app_error_handler)
app.add_exception_handler(Exception, unhandled_exception_handler)

# Include routers
# app.include_router(auth.router)
# app.include_router(assets.router)
# app.include_router(allocations.router)
# app.include_router(bookings.router)
# app.include_router(maintenance.router)
# app.include_router(audit.router)

@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "ok"}
