from pydantic import BaseModel, UUID4
from datetime import datetime
from typing import Optional
from app.models.domain import MaintenanceStatusEnum, MaintenancePriorityEnum

class MaintenanceTicketCreate(BaseModel):
    asset_id: UUID4
    issue_description: str
    priority: MaintenancePriorityEnum

class MaintenanceTicketResponse(BaseModel):
    id: UUID4
    asset_id: UUID4
    raised_by: UUID4
    issue_description: str
    priority: MaintenancePriorityEnum
    status: MaintenanceStatusEnum
    technician_id: Optional[UUID4] = None
    approved_by: Optional[UUID4] = None
    resolved_at: Optional[datetime] = None
    created_at: datetime
    
    model_config = {"from_attributes": True}
