import uuid
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError

from app.models.domain import Allocation, AllocationStatusEnum, AssetStatusEnum, TransferRequest, TransferStatusEnum
from app.schemas.allocations import AllocationCreate
from app.repositories.allocations import allocation_repo, transfer_repo
from app.core.errors import ConflictError, NotFoundError, ValidationError

class AllocationService:
    @staticmethod
    async def allocate_asset(session: AsyncSession, *, data: AllocationCreate, allocated_by_id: uuid.UUID) -> Allocation:
        # 1. Double allocation prevention using Postgres unique partial index 
        # (asset_id) WHERE status = 'active'
        try:
            async with session.begin_nested():
                new_allocation = Allocation(
                    asset_id=data.asset_id,
                    employee_id=data.employee_id,
                    allocated_by=allocated_by_id,
                    status=AllocationStatusEnum.active
                )
                session.add(new_allocation)
                await session.flush()
                return new_allocation
        except IntegrityError:
            # We don't pre-check to avoid races; we just catch the DB-level violation
            raise ConflictError(
                message=f"Asset {data.asset_id} is already allocated.",
                code="ASSET_ALREADY_ALLOCATED"
            )

    @staticmethod
    async def return_asset(session: AsyncSession, *, allocation_id: uuid.UUID, condition: str) -> Allocation:
        allocation = await allocation_repo.get(session, allocation_id)
        if not allocation:
            raise NotFoundError("Allocation not found")
        if allocation.status != AllocationStatusEnum.active:
            raise ConflictError("Allocation is not active", code="ALLOCATION_NOT_ACTIVE")
        
        allocation.status = AllocationStatusEnum.returned
        allocation.returned_at = datetime.utcnow()
        allocation.return_condition = condition
        session.add(allocation)
        await session.flush()
        return allocation

    @staticmethod
    async def approve_transfer(session: AsyncSession, *, transfer_id: uuid.UUID, decided_by_id: uuid.UUID) -> TransferRequest:
        transfer = await transfer_repo.get(session, transfer_id)
        if not transfer:
            raise NotFoundError("Transfer request not found")
        if transfer.status != TransferStatusEnum.pending:
            raise ConflictError("Transfer is not pending", code="TRANSFER_NOT_PENDING")
            
        old_allocation = await allocation_repo.get_active_allocation_for_asset(session, transfer.asset_id)
        if not old_allocation or old_allocation.employee_id != transfer.from_employee_id:
            raise ConflictError("Original allocation is no longer valid for this transfer.", code="TRANSFER_INVALID")

        # 3. Transfer approval: closing old and opening new in one transaction block
        try:
            async with session.begin_nested():
                # Close old
                old_allocation.status = AllocationStatusEnum.transferred
                old_allocation.returned_at = datetime.utcnow()
                old_allocation.return_condition = "Transferred"
                session.add(old_allocation)
                
                # Open new
                new_allocation = Allocation(
                    asset_id=transfer.asset_id,
                    employee_id=transfer.to_employee_id,
                    allocated_by=decided_by_id,
                    status=AllocationStatusEnum.active
                )
                session.add(new_allocation)
                
                # Mark approved
                transfer.status = TransferStatusEnum.approved
                transfer.decided_by = decided_by_id
                transfer.decided_at = datetime.utcnow()
                session.add(transfer)
                
                await session.flush()
                return transfer
        except IntegrityError:
            raise ConflictError("Failed to process transfer due to data conflict.", code="TRANSFER_CONFLICT")
