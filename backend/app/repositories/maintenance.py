from app.models.domain import MaintenanceTicket
from app.repositories.base import BaseRepository

class MaintenanceTicketRepository(BaseRepository[MaintenanceTicket]):
    def __init__(self):
        super().__init__(MaintenanceTicket)

maintenance_repo = MaintenanceTicketRepository()
