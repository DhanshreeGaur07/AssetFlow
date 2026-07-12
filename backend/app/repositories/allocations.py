import uuid
from typing import Optional, List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_

from app.models.domain import Allocation, AllocationStatusEnum, TransferRequest, TransferStatusEnum
from app.repositories.base import BaseRepository

class AllocationRepository(BaseRepository[Allocation]):
    def __init__(self):
        super().__init__(Allocation)
        
    async def get_active_allocation_for_asset(self, session: AsyncSession, asset_id: uuid.UUID) -> Optional[Allocation]:
        result = await session.execute(
            select(Allocation).where(
                and_(Allocation.asset_id == asset_id, Allocation.status == AllocationStatusEnum.active)
            )
        )
        return result.scalar_one_or_none()

class TransferRequestRepository(BaseRepository[TransferRequest]):
    def __init__(self):
        super().__init__(TransferRequest)
        
allocation_repo = AllocationRepository()
transfer_repo = TransferRequestRepository()
