from pydantic import BaseModel, UUID4
from datetime import datetime
from typing import Optional
from app.models.domain import BookingStatusEnum

class BookingCreate(BaseModel):
    resource_id: UUID4
    start_time: datetime
    end_time: datetime
    purpose: str

class BookingResponse(BaseModel):
    id: UUID4
    resource_id: UUID4
    booked_by: UUID4
    start_time: datetime
    end_time: datetime
    purpose: str
    status: BookingStatusEnum
    created_at: datetime
    
    model_config = {"from_attributes": True}
