from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import auth, assets, allocations, bookings

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AssetFlow API")

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(assets.router)
app.include_router(allocations.router)
app.include_router(bookings.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to AssetFlow API"}
