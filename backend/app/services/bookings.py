import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError

from app.models.domain import Booking, BookingStatusEnum
from app.schemas.bookings import BookingCreate
from app.repositories.bookings import booking_repo
from app.core.errors import ConflictError

class BookingService:
    @staticmethod
    async def create_booking(session: AsyncSession, *, data: BookingCreate, booked_by_id: uuid.UUID) -> Booking:
        # 2. Booking conflicts: Postgres EXCLUDE constraint handles overlap prevention
        try:
            async with session.begin_nested():
                new_booking = Booking(
                    resource_id=data.resource_id,
                    start_time=data.start_time,
                    end_time=data.end_time,
                    purpose=data.purpose,
                    booked_by=booked_by_id,
                    status=BookingStatusEnum.confirmed
                )
                session.add(new_booking)
                await session.flush()
                return new_booking
        except IntegrityError:
            # We don't query for availability here to prevent a race condition.
            # The database rejects overlapping tstzrange values.
            raise ConflictError(
                message="The requested time slot is unavailable.",
                code="SLOT_UNAVAILABLE"
            )

    @staticmethod
    async def cancel_booking(session: AsyncSession, *, booking_id: uuid.UUID, user_id: uuid.UUID, is_admin: bool) -> Booking:
        booking = await booking_repo.get(session, booking_id)
        if not booking:
            pass # Or raise NotFoundError
            
        # Optional: check if booked_by == user_id or is_admin
        booking.status = BookingStatusEnum.cancelled
        session.add(booking)
        await session.flush()
        return booking
