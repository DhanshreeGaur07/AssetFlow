from app.models.domain import Booking
from app.repositories.base import BaseRepository

class BookingRepository(BaseRepository[Booking]):
    def __init__(self):
        super().__init__(Booking)

booking_repo = BookingRepository()
