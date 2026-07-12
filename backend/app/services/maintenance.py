import uuid
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.domain import MaintenanceTicket, MaintenanceStatusEnum, AssetStatusEnum, Asset
from app.schemas.maintenance import MaintenanceTicketCreate
from app.repositories.maintenance import maintenance_repo
from app.core.errors import ConflictError, NotFoundError

class MaintenanceService:
    # Define valid transitions
    VALID_TRANSITIONS = {
        MaintenanceStatusEnum.pending: [MaintenanceStatusEnum.approved], # omitting rejected for brevity, could add if needed
        MaintenanceStatusEnum.approved: [MaintenanceStatusEnum.technician_assigned],
        MaintenanceStatusEnum.technician_assigned: [MaintenanceStatusEnum.in_progress],
        MaintenanceStatusEnum.in_progress: [MaintenanceStatusEnum.resolved]
    }

    @staticmethod
    def _validate_transition(current: MaintenanceStatusEnum, target: MaintenanceStatusEnum):
        if target not in MaintenanceService.VALID_TRANSITIONS.get(current, []):
            raise ConflictError(
                f"Cannot transition from {current} to {target}",
                code="INVALID_STATE_TRANSITION"
            )

    @staticmethod
    async def approve_ticket(session: AsyncSession, *, ticket_id: uuid.UUID, approved_by_id: uuid.UUID) -> MaintenanceTicket:
        ticket = await maintenance_repo.get(session, ticket_id)
        if not ticket:
            raise NotFoundError("Ticket not found")
        
        MaintenanceService._validate_transition(ticket.status, MaintenanceStatusEnum.approved)
        
        async with session.begin_nested():
            ticket.status = MaintenanceStatusEnum.approved
            ticket.approved_by = approved_by_id
            session.add(ticket)
            
            # Update asset status
            asset = await session.get(Asset, ticket.asset_id)
            asset.status = AssetStatusEnum.maintenance
            session.add(asset)
            
            await session.flush()
        return ticket

    @staticmethod
    async def assign_technician(session: AsyncSession, *, ticket_id: uuid.UUID, technician_id: uuid.UUID) -> MaintenanceTicket:
        ticket = await maintenance_repo.get(session, ticket_id)
        if not ticket:
            raise NotFoundError("Ticket not found")
        
        MaintenanceService._validate_transition(ticket.status, MaintenanceStatusEnum.technician_assigned)
        
        ticket.status = MaintenanceStatusEnum.technician_assigned
        ticket.technician_id = technician_id
        session.add(ticket)
        await session.flush()
        return ticket

    @staticmethod
    async def start_work(session: AsyncSession, *, ticket_id: uuid.UUID) -> MaintenanceTicket:
        ticket = await maintenance_repo.get(session, ticket_id)
        if not ticket:
            raise NotFoundError("Ticket not found")
            
        MaintenanceService._validate_transition(ticket.status, MaintenanceStatusEnum.in_progress)
        
        ticket.status = MaintenanceStatusEnum.in_progress
        session.add(ticket)
        await session.flush()
        return ticket

    @staticmethod
    async def resolve_ticket(session: AsyncSession, *, ticket_id: uuid.UUID) -> MaintenanceTicket:
        ticket = await maintenance_repo.get(session, ticket_id)
        if not ticket:
            raise NotFoundError("Ticket not found")
            
        MaintenanceService._validate_transition(ticket.status, MaintenanceStatusEnum.resolved)
        
        async with session.begin_nested():
            ticket.status = MaintenanceStatusEnum.resolved
            ticket.resolved_at = datetime.utcnow()
            session.add(ticket)
            
            # Update asset status back to available
            asset = await session.get(Asset, ticket.asset_id)
            asset.status = AssetStatusEnum.available
            session.add(asset)
            
            await session.flush()
        return ticket
