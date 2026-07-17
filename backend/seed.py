# pyrefly: ignore [missing-import]
from sqlalchemy.orm import Session
from datetime import datetime, timedelta, timezone

from backend.database import SessionLocal, engine, Base
from backend.models import User, UserRole, Asset, AssetStatus, Allocation, AllocationStatus, ResourceBooking
from backend.auth import get_password_hash

def seed_db():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Create users
    admin = User(name="Admin User", email="admin@company.com", hashed_password=get_password_hash("admin123"), role=UserRole.ADMIN)
    priya = User(name="Priya Shah", email="priya@company.com", hashed_password=get_password_hash("password"), role=UserRole.EMPLOYEE)
    db.add_all([admin, priya])
    db.commit()

    # Create assets
    laptop = Asset(tag="AF-0114", name="MacBook Pro 16", category="Laptop", status=AssetStatus.ALLOCATED, is_shared=False)
    projector = Asset(tag="AF-0062", name="Epson Projector", category="Electronics", status=AssetStatus.AVAILABLE, is_shared=False)
    room = Asset(tag="ROOM-B2", name="Room B2", category="Room", status=AssetStatus.AVAILABLE, is_shared=True)
    
    # Add dummy assets to match counts (128 Available, 76 Allocated, 4 Available (another category?), 9 Active Bookings, 3 Pending, 12 Upcoming Returns)
    db.add_all([laptop, projector, room])
    
    for i in range(125):
        db.add(Asset(tag=f"AF-A-{i}", name=f"Available Asset {i}", category="Misc", status=AssetStatus.AVAILABLE, is_shared=False))
    
    for i in range(75):
        db.add(Asset(tag=f"AF-ALL-{i}", name=f"Allocated Asset {i}", category="Misc", status=AssetStatus.ALLOCATED, is_shared=False))

    db.commit()

    # Create allocations
    allocation = Allocation(asset_id=laptop.id, allocated_to_id=priya.id, status=AllocationStatus.ACTIVE)
    db.add(allocation)

    # Create bookings
    booking = ResourceBooking(
        asset_id=room.id, 
        booked_by_id=priya.id,
        start_time=datetime.now(timezone.utc) + timedelta(hours=1),
        end_time=datetime.now(timezone.utc) + timedelta(hours=2),
        status="Confirmed"
    )
    db.add(booking)
    
    db.commit()
    db.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    seed_db()
