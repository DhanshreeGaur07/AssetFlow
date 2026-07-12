from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Any
import uuid

from app.core.database import get_db
from app.models.domain import User, RoleEnum
from app.dependencies.auth import get_current_user, require_roles
from app.schemas.base import SuccessResponse
from app.schemas.allocations import (
    AllocationCreate, AllocationResponse, 
    TransferRequestCreate, TransferRequestResponse,
    AllocationReturn
)
from app.services.allocations import AllocationService

router = APIRouter(prefix="/api/v1", tags=["Allocations & Transfers"])

@router.post("/allocations", response_model=SuccessResponse[AllocationResponse])
async def create_allocation(
    data: AllocationCreate,
    current_user: User = Depends(require_roles([RoleEnum.admin, RoleEnum.dept_head])),
    session: AsyncSession = Depends(get_db)
) -> Any:
    """Create a new allocation. Will return 409 ASSET_ALREADY_ALLOCATED if active allocation exists."""
    allocation = await AllocationService.allocate_asset(
        session=session, 
        data=data, 
        allocated_by_id=current_user.id
    )
    return SuccessResponse(data=AllocationResponse.model_validate(allocation))

@router.post("/allocations/{id}/return", response_model=SuccessResponse[AllocationResponse])
async def return_allocation(
    id: uuid.UUID,
    data: AllocationReturn,
    current_user: User = Depends(require_roles([RoleEnum.admin, RoleEnum.dept_head])),
    session: AsyncSession = Depends(get_db)
) -> Any:
    """Mark an allocation as returned."""
    allocation = await AllocationService.return_asset(
        session=session,
        allocation_id=id,
        condition=data.return_condition
    )
    return SuccessResponse(data=AllocationResponse.model_validate(allocation))

@router.post("/transfer-requests", response_model=SuccessResponse[TransferRequestResponse])
async def create_transfer_request(
    data: TransferRequestCreate,
    current_user: User = Depends(get_current_user), # Any auth user (employee) can request
    session: AsyncSession = Depends(get_db)
) -> Any:
    """Request to transfer an asset currently held by the user to another employee."""
    # To fully implement, we would create a TransferRequest repo method
    # Here we simulate the repo call for the router structure
    pass

@router.patch("/transfer-requests/{id}/approve", response_model=SuccessResponse[TransferRequestResponse])
async def approve_transfer_request(
    id: uuid.UUID,
    current_user: User = Depends(require_roles([RoleEnum.admin, RoleEnum.dept_head])),
    session: AsyncSession = Depends(get_db)
) -> Any:
    """Approve a transfer: closes old allocation, opens new allocation in one transaction."""
    transfer = await AllocationService.approve_transfer(
        session=session,
        transfer_id=id,
        decided_by_id=current_user.id
    )
    return SuccessResponse(data=TransferRequestResponse.model_validate(transfer))
