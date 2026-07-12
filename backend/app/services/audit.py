import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.models.domain import AuditCycle, AuditItem, AuditItemStatusEnum, AuditCycleStatusEnum, Asset
from app.repositories.base import BaseRepository
from app.core.errors import ConflictError, NotFoundError

class AuditRepository(BaseRepository[AuditCycle]):
    def __init__(self):
        super().__init__(AuditCycle)

audit_repo = AuditRepository()

class AuditService:
    @staticmethod
    async def close_cycle(session: AsyncSession, *, cycle_id: uuid.UUID) -> AuditCycle:
        cycle = await audit_repo.get(session, cycle_id)
        if not cycle:
            raise NotFoundError("Audit cycle not found")
        
        if cycle.status == AuditCycleStatusEnum.closed:
            return cycle

        async with session.begin_nested():
            # Check for pending items
            # Eager load the asset to get the tag for the error message
            result = await session.execute(
                select(AuditItem).options(selectinload(AuditItem.asset)).where(
                    AuditItem.audit_cycle_id == cycle_id,
                    AuditItem.verification_status == AuditItemStatusEnum.pending
                )
            )
            pending_items = result.scalars().all()
            
            if pending_items:
                unverified_tags = [item.asset.tag for item in pending_items if hasattr(item, 'asset') and item.asset]
                raise ConflictError(
                    message=f"Audit is incomplete. Unverified assets: {', '.join(unverified_tags)}",
                    code="AUDIT_INCOMPLETE",
                    details={"unverified_tags": unverified_tags}
                )

            cycle.status = AuditCycleStatusEnum.closed
            session.add(cycle)
            await session.flush()
            
        return cycle
