"""add_raw_sql_constraints

Revision ID: becb7ad804c3
Revises: 
Create Date: 2026-07-12 10:30:30.131984

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'becb7ad804c3'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Requires btree_gist extension for the EXCLUDE constraint
    op.execute('CREATE EXTENSION IF NOT EXISTS btree_gist;')
    
    # 1. Partial Unique Index on Allocations
    # Prevents an asset from having more than one active allocation
    op.execute('''
        CREATE UNIQUE INDEX idx_allocations_single_active 
        ON allocations (asset_id) 
        WHERE status = 'active';
    ''')

    # 2. EXCLUDE Constraint on Bookings
    # Prevents overlapping bookings for the same resource
    op.execute('''
        ALTER TABLE bookings 
        ADD CONSTRAINT exclude_overlapping_bookings 
        EXCLUDE USING gist (
            resource_id WITH =, 
            tstzrange(start_time, end_time) WITH &&
        ) 
        WHERE (status = 'confirmed');
    ''')


def downgrade() -> None:
    op.execute('ALTER TABLE bookings DROP CONSTRAINT exclude_overlapping_bookings;')
    op.execute('DROP INDEX idx_allocations_single_active;')
