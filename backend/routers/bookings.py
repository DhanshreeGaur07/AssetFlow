from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from .. import schemas, models, auth
from ..database import get_db

router = APIRouter(prefix="/api/bookings", tags=["bookings"])

@router.post("/", response_model=schemas.ResourceBookingResponse)
def book_resource(
    booking: schemas.ResourceBookingCreate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    # Check if asset exists and is shared
    asset = db.query(models.Asset).filter(models.Asset.id == booking.asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")
    if not asset.is_shared:
        raise HTTPException(status_code=400, detail="This asset is not bookable/shared")

    # Overlap validation
    overlapping_booking = db.query(models.ResourceBooking).filter(
        models.ResourceBooking.asset_id == booking.asset_id,
        models.ResourceBooking.status != "Cancelled",
        models.ResourceBooking.start_time < booking.end_time,
        models.ResourceBooking.end_time > booking.start_time
    ).first()

    if overlapping_booking:
        raise HTTPException(
            status_code=409, 
            detail="Time slot overlaps with an existing booking."
        )

    # Proceed to book
    db_booking = models.ResourceBooking(**booking.model_dump(), booked_by_id=current_user.id)
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

@router.get("/", response_model=List[schemas.ResourceBookingResponse])
def get_bookings(asset_id: int = None, db: Session = Depends(get_db)):
    query = db.query(models.ResourceBooking)
    if asset_id:
        query = query.filter(models.ResourceBooking.asset_id == asset_id)
    return query.all()
