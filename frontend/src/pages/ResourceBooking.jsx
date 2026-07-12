import React, { useState } from 'react';
import {
  Search, Calendar, Clock, ChevronDown, AlertTriangle,
  CheckCircle, X, Plus, Repeat, Headphones
} from 'lucide-react';
import './assetPages.css';

const timeSlots = [
  '09:00','09:30','10:00','10:30','11:00','11:30',
  '12:00','12:30','13:00','13:30','14:00','14:30',
  '15:00','15:30','16:00','16:30','17:00',
];

const bookingBlocks = [
  { top: 0,   height: 112, title: 'Procurement Team Sync',  time: '09:00 – 10:00', cls: 'am-booking-block--navy' },
  { top: 240, height: 168, title: 'Scheduled Maintenance',  time: '11:00 – 12:30', cls: 'am-booking-block--amber' },
  { top: 480, height: 112, title: 'Q3 Planning Session',    time: '13:00 – 14:00', cls: 'am-booking-block--navy' },
];

const upcomingBookings = [
  { id: 'RES-8841', resource: 'Conference Room A', by: 'Sarah Jenkins',  datetime: 'Oct 24 · 13:00–14:00', status: 'confirmed' },
  { id: 'RES-8832', resource: 'Projector P-01',    by: 'David Chen',     datetime: 'Oct 25 · 09:00–17:00', status: 'pending'   },
  { id: 'RES-8819', resource: 'Vehicle VH-04',     by: 'Arjun Nair',     datetime: 'Oct 26 · 08:00–12:00', status: 'confirmed' },
];

const ResourceBooking = () => {
  const [hasConflict, setHasConflict] = useState(false);

  return (
    <div className="am-page">

      {/* Header */}
      <div className="am-page-header">
        <div>
          <h1 className="am-page-title">Resource Booking</h1>
          <p className="am-page-subtitle">Reserve meeting rooms, shared assets, and equipment with real-time availability.</p>
        </div>
        <div className="am-header-actions">
          <button className="btn btn-secondary">My Bookings</button>
          <button className="btn btn-amber"><Plus size={14} /> Book Resource</button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="am-filters">
        <div className="am-filter-row">
          <div className="am-search" style={{ maxWidth: 320 }}>
            <Search size={15} className="am-search__icon" />
            <input className="am-search__input" type="text" placeholder="Search rooms, projectors, vehicles…" />
          </div>
          {[['Resource Type', ['Meeting Room', 'Vehicle', 'Laptop']], ['Building', ['HQ Building', 'Annex']]].map(([label, opts]) => (
            <div key={label} style={{ position: 'relative' }}>
              <select className="am-chip" style={{ height: 32, paddingRight: 28, appearance: 'none', cursor: 'pointer' }}>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={11} style={{ position: 'absolute', right: 9, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--muted)' }} />
            </div>
          ))}
          <input type="date" className="am-chip" style={{ height: 32, cursor: 'pointer' }} />
        </div>
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 18, alignItems: 'start' }}>

        {/* Scheduler */}
        <div className="am-scheduler">
          <div className="am-scheduler__header">
            <div>
              <div className="am-scheduler__title">Conference Room A</div>
              <div className="am-scheduler__sub">Capacity: 12 · 4th Floor, HQ</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm btn-icon"><Calendar size={14} /></button>
              <button className="btn btn-secondary btn-sm" style={{ minWidth: 60 }}>Today</button>
            </div>
          </div>

          <div className="am-scheduler__body" style={{ position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              {timeSlots.map((time, idx) => (
                <div key={idx} className="am-timeslot">
                  <div className="am-timeslot__label">{time}</div>
                  <div className="am-timeslot__track" />
                </div>
              ))}

              {/* Booking blocks */}
              {bookingBlocks.map((b, i) => (
                <div key={i} className={`am-booking-block ${b.cls}`}
                  style={{ top: 52 + b.top, height: b.height }}>
                  <div className="am-booking-block__title">{b.title}</div>
                  <div className="am-booking-block__time"><Clock size={10} style={{ display: 'inline', marginRight: 3 }} />{b.time}</div>
                </div>
              ))}

              {/* Current time line */}
              <div className="am-time-now" style={{ top: 310 }} />
            </div>
          </div>
        </div>

        {/* Right: availability + form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Availability pill */}
          <div className="am-avail-pill">
            <div className="am-avail-dot am-avail-dot--green" />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>Available Now</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>Next booking at 13:00</div>
            </div>
          </div>

          {/* Booking form */}
          <div className="am-card">
            <div className="am-card__header"><span className="am-card__title">New Booking</span></div>
            <div className="am-card__body" style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>

              {hasConflict && (
                <div className="am-alert am-alert--danger">
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: 2 }}>Time conflict detected</div>
                    <div style={{ fontSize: 12 }}>Procurement Team (09:00–10:00) conflicts with your selected slot.</div>
                    <button className="btn btn-sm btn-secondary" style={{ marginTop: 7, color: '#991B1B', borderColor: 'rgba(220,38,38,0.30)' }}>
                      Choose Another Slot
                    </button>
                  </div>
                </div>
              )}

              <div className="am-form-group">
                <label className="am-label">Booking Title</label>
                <input className="am-input" type="text" placeholder="e.g. Q3 Planning Session" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="am-form-group">
                  <label className="am-label">Resource</label>
                  <select className="am-select">
                    <option>Conference Room A</option>
                    <option>Projector P-01</option>
                  </select>
                </div>
                <div className="am-form-group">
                  <label className="am-label">Requested By</label>
                  <input className="am-input am-input--readonly" readOnly value="Priya Shah" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                <div className="am-form-group">
                  <label className="am-label">Date</label>
                  <input type="date" className="am-input" />
                </div>
                <div className="am-form-group">
                  <label className="am-label">Start</label>
                  <input type="time" defaultValue="09:30" className={`am-input ${hasConflict ? 'am-input--conflict' : ''}`}
                    style={hasConflict ? { borderColor: '#DC2626', boxShadow: '0 0 0 3px rgba(220,38,38,0.10)' } : {}}
                    onChange={() => setHasConflict(true)} />
                </div>
                <div className="am-form-group">
                  <label className="am-label">End</label>
                  <input type="time" defaultValue="10:30" className="am-input"
                    style={hasConflict ? { borderColor: '#DC2626' } : {}} />
                </div>
              </div>

              <div className="am-form-group">
                <label className="am-label">Purpose</label>
                <textarea className="am-textarea" rows={3} placeholder="Detailed requirements or agenda…" />
              </div>

              <div style={{ display: 'flex', gap: 20, padding: '10px 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
                {[['Recurring Booking', Repeat], ['Needs IT Support', Headphones]].map(([l, Icon]) => (
                  <label key={l} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--ink-soft)', cursor: 'pointer' }}>
                    <input type="checkbox" style={{ accentColor: 'var(--shed-500)', width: 14, height: 14 }} />
                    <Icon size={13} style={{ color: 'var(--muted)' }} /> {l}
                  </label>
                ))}
              </div>
            </div>
            <div className="am-card__footer" style={{ justifyContent: 'flex-end', gap: 8 }}>
              <button className="btn btn-secondary btn-sm">Cancel</button>
              <button className="btn btn-secondary btn-sm">Save Draft</button>
              <button className="btn btn-primary btn-sm">Book Slot</button>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming bookings table */}
      <div className="am-card">
        <div className="am-card__header">
          <span className="am-card__title">Upcoming Bookings</span>
          <button className="btn btn-ghost btn-sm">View all</button>
        </div>
        <div className="am-table-wrap">
          <table className="am-table">
            <thead>
              <tr>
                <th>Booking ID</th><th>Resource</th><th>Booked By</th>
                <th>Date & Time</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {upcomingBookings.map((row, i) => (
                <tr key={i}>
                  <td><span className="am-table__tag">{row.id}</span></td>
                  <td className="am-table__name">{row.resource}</td>
                  <td>{row.by}</td>
                  <td className="am-table__muted">{row.datetime}</td>
                  <td><span className={`am-status am-status--${row.status}`}>{row.status}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                      <button className="btn btn-ghost btn-sm" style={{ color: '#DC2626' }}><X size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default ResourceBooking;
