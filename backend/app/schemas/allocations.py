from pydantic import BaseModel, UUID4, Field
from datetime import datetime
from typing import Optional
from app.models.domain import AllocationStatusEnum

class AllocationCreate(BaseModel):
    asset_id: UUID4
    employee_id: UUID4
    
class AllocationResponse(BaseModel):
    id: UUID4
    asset_id: UUID4
    employee_id: UUID4
    allocated_by: UUID4
    allocated_at: datetime
    returned_at: Optional[datetime] = None
    return_condition: Optional[str] = None
    status: AllocationStatusEnum

    model_config = {"from_attributes": True}

class AllocationReturn(BaseModel):
    return_condition: str

class TransferRequestCreate(BaseModel):
    asset_id: UUID4
    to_employee_id: UUID4
    reason: str

class TransferRequestResponse(BaseModel):
    id: UUID4
    asset_id: UUID4
    from_employee_id: UUID4
    to_employee_id: UUID4
    reason: str
    status: str
    requested_by: UUID4
    decided_by: Optional[UUID4] = None
    decided_at: Optional[datetime] = None
    created_at: datetime
    
    model_config = {"from_attributes": True}
