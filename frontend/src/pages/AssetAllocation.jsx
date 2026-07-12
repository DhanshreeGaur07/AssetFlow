import React from 'react';
import {
  Search, AlertTriangle, QrCode, CheckCircle, Clock,
  UploadCloud, UserPlus, ArrowRightLeft, RotateCcw,
  Wrench, Printer, MapPin, Plus, ArrowRight
} from 'lucide-react';
import './assetPages.css';

const historyItems = [
  { date: 'Mar 12, 2026', title: 'Allocated to Priya Shah', sub: 'Engineering Dept · Assigned by Admin', icon: UserPlus, active: true },
  { date: 'Jan 04, 2026', title: 'Returned by Arjun Nair',  sub: 'Condition: Good · Maintenance completed', icon: RotateCcw },
  { date: 'Dec 18, 2025', title: 'Transferred from Finance', sub: 'To HR Department · Approved by Asset Manager', icon: ArrowRightLeft },
  { date: 'Nov 02, 2025', title: 'Asset Registered',         sub: 'New Purchase · Added by System Admin', icon: CheckCircle },
];

const workflowSteps = [
  { label: 'Requester',            status: 'active' },
  { label: 'Dept Manager',         status: 'pending' },
  { label: 'Asset Admin',          status: 'pending' },
  { label: 'Completed',            status: 'pending' },
];

const AssetAllocation = () => (
  <div className="am-page">

    {/* Header */}
    <div className="am-page-header">
      <div>
        <h1 className="am-page-title">Asset Allocation & Transfer</h1>
        <p className="am-page-subtitle">Allocate assets, initiate transfers, and maintain complete ownership history.</p>
      </div>
      <div className="am-header-actions">
        <button className="btn btn-secondary">View Inventory</button>
        <button className="btn btn-amber"><Plus size={14} /> New Allocation</button>
      </div>
    </div>

    {/* Grid layout */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18, alignItems: 'start' }}>

      {/* ── LEFT COLUMN ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

        {/* Asset Selection */}
        <div className="am-card">
          <div className="am-card__header">
            <span className="am-card__title">Asset Selection</span>
          </div>
          <div className="am-card__body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            {/* Search */}
            <div className="am-search">
              <Search size={15} className="am-search__icon" />
              <input
                className="am-search__input"
                style={{ height: 42 }}
                type="text"
                defaultValue="AF-0114"
                placeholder="Search by tag, QR, name…"
              />
            </div>

            {/* Alert */}
            <div className="am-alert am-alert--danger">
              <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontWeight: 700, marginBottom: 3 }}>Already allocated to Priya Shah (Engineering)</div>
                <div style={{ fontSize: 13 }}>Direct re-allocation is restricted. Submit a transfer request for administrator approval.</div>
                <button className="btn btn-sm btn-secondary" style={{ marginTop: 8, color: '#991B1B', borderColor: 'rgba(220,38,38,0.30)' }}>
                  View Current Allocation
                </button>
              </div>
            </div>

            {/* Asset info */}
            <div style={{ background: 'var(--canvas)', border: '1px solid var(--border-light)', borderRadius: 'var(--r-md)', padding: '16px 18px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div className="am-info-grid" style={{ flex: 1 }}>
                {[
                  { label: 'Asset Tag',     value: 'AF-0114', mono: true },
                  { label: 'Category',      value: 'Electronics' },
                  { label: 'Department',    value: 'Engineering' },
                  { label: 'Status',        value: 'Allocated', badge: true },
                  { label: 'Serial No.',    value: 'C02DG543MD6R', mono: true },
                  { label: 'Location',      value: 'Bengaluru HQ' },
                  { label: 'Condition',     value: 'Good' },
                  { label: 'Warranty',      value: 'Active', green: true },
                ].map((f) => (
                  <div key={f.label}>
                    <span className="am-info-item__label">{f.label}</span>
                    {f.badge
                      ? <span className="am-status am-status--allocated">{f.value}</span>
                      : <span className="am-info-item__value" style={{
                          fontFamily: f.mono ? "'JetBrains Mono',monospace" : undefined,
                          fontSize: f.mono ? 12.5 : undefined,
                          color: f.green ? 'var(--clr-available)' : undefined,
                          fontWeight: f.green ? 600 : undefined,
                        }}>{f.value}</span>
                    }
                  </div>
                ))}
              </div>
              <div style={{ width: 68, height: 68, border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)', flexShrink: 0 }}>
                <QrCode size={48} style={{ color: 'var(--shed-200)' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Transfer form */}
        <div className="am-card">
          <div className="am-card__header"><span className="am-card__title">Transfer Request</span></div>
          <div className="am-card__body" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {/* From (read-only) */}
              <div style={{ background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[['Current Employee', 'Priya Shah'], ['Department', 'Engineering'], ['Manager', 'Arjun Nair']].map(([l, v]) => (
                  <div key={l} className="am-form-group">
                    <label className="am-label">{l}</label>
                    <input className="am-input am-input--readonly" readOnly value={v} />
                  </div>
                ))}
              </div>
              {/* To (editable) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="am-form-group">
                  <label className="am-label">Transfer To</label>
                  <select className="am-select"><option>Select Employee…</option><option>David Chen</option><option>Sarah Jenkins</option></select>
                </div>
                <div className="am-form-group">
                  <label className="am-label">Target Department</label>
                  <select className="am-select"><option>Select Department…</option><option>Design</option><option>Marketing</option></select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div className="am-form-group">
                    <label className="am-label">Effective Date</label>
                    <input type="date" className="am-input" />
                  </div>
                  <div className="am-form-group">
                    <label className="am-label">Priority</label>
                    <select className="am-select"><option>Normal</option><option>High</option><option>Urgent</option></select>
                  </div>
                </div>
              </div>
            </div>

            <div className="am-form-group">
              <label className="am-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Reason for Transfer</span>
                <span style={{ color: 'var(--muted)', fontWeight: 400, letterSpacing: 0 }}>0 / 500</span>
              </label>
              <textarea className="am-textarea" placeholder="Provide detailed justification for this transfer request…" rows={4} />
            </div>

            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {['Temporary Allocation', 'Transfer with Accessories'].map((l, i) => (
                <label key={l} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, color: 'var(--ink-soft)', cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked={i === 1} style={{ accentColor: 'var(--shed-500)', width: 15, height: 15 }} />
                  {l}
                </label>
              ))}
            </div>

            {/* Upload */}
            <div className="am-dropzone">
              <div className="am-dropzone__icon"><UploadCloud size={26} /></div>
              <div className="am-dropzone__text">Upload Approval Documents (Optional)</div>
              <div className="am-dropzone__hint">PDF, JPG, PNG up to 5MB</div>
            </div>

            {/* Approval workflow */}
            <div style={{ background: 'var(--canvas)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '18px 20px' }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 20 }}>Approval Workflow</div>
              <div className="am-workflow">
                {workflowSteps.map((s, i) => (
                  <div key={i} className="am-workflow-step">
                    <div className={`am-workflow-dot ${s.status === 'active' ? 'am-workflow-dot--active' : s.status === 'done' ? 'am-workflow-dot--done' : ''}`}>
                      {s.status === 'done' ? <CheckCircle size={14} /> : i + 1}
                    </div>
                    <span className={`am-workflow-label ${s.status === 'active' ? 'am-workflow-label--active' : ''}`}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="am-card__footer" style={{ justifyContent: 'flex-end', gap: 9 }}>
            <button className="btn btn-secondary">Cancel</button>
            <button className="btn btn-secondary">Save Draft</button>
            <button className="btn btn-primary">Submit Request <ArrowRight size={13} /></button>
          </div>
        </div>

        {/* Recent transfers table */}
        <div className="am-card">
          <div className="am-card__header"><span className="am-card__title">Recent Transfer Requests</span></div>
          <div className="am-table-wrap">
            <table className="am-table">
              <thead>
                <tr>
                  <th>Request ID</th><th>Asset</th><th>From</th><th>To</th><th>Status</th><th style={{ textAlign: 'right' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 'TRQ-1042', asset: 'MacBook Pro (AF-0317)', from: 'Rahul Kumar', to: 'Sarah Jenkins', status: 'Pending',   date: 'Oct 24, 2026' },
                  { id: 'TRQ-1038', asset: 'Office Chair (AF-0201)', from: 'Warehouse',   to: 'David Chen',   status: 'Completed', date: 'Oct 21, 2026' },
                ].map((row, i) => (
                  <tr key={i}>
                    <td><span className="am-table__tag">{row.id}</span></td>
                    <td className="am-table__name">{row.asset}</td>
                    <td className="am-table__muted">{row.from}</td>
                    <td>{row.to}</td>
                    <td><span className={`am-status ${row.status === 'Pending' ? 'am-status--pending' : 'am-status--completed'}`}>{row.status}</span></td>
                    <td style={{ textAlign: 'right' }} className="am-table__muted">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── RIGHT COLUMN ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 16 }}>

        {/* Current allocation */}
        <div className="am-card">
          <div className="am-card__header"><span className="am-card__title">Current Allocation</span></div>
          <div className="am-card__body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,var(--shed-750),var(--shed-500))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>PS</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Priya Shah</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Engineering Dept</div>
              </div>
            </div>
            <div className="am-divider" style={{ margin: '0' }} />
            <div className="am-info-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
              {[
                ['Since',    'Mar 12, 2026'],
                ['Return',   'Indefinite'],
                ['Location', 'Bengaluru HQ'],
                ['Manager',  'Arjun Nair'],
              ].map(([l, v]) => (
                <div key={l}>
                  <span className="am-info-item__label">{l}</span>
                  <span className="am-info-item__value">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* History */}
        <div className="am-card">
          <div className="am-card__header">
            <div>
              <div className="am-card__title">Allocation History</div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Complete lifecycle of this asset</div>
            </div>
          </div>
          <div className="am-card__body" style={{ paddingTop: 10 }}>
            <div className="am-timeline">
              {historyItems.map((item, i) => (
                <div key={i} className="am-timeline-item">
                  <div className={`am-timeline-dot ${item.active ? 'am-timeline-dot--active' : ''}`}>
                    <item.icon size={14} />
                  </div>
                  <div className="am-timeline-body">
                    <div className="am-timeline-date">{item.date}</div>
                    <div className="am-timeline-title">{item.title}</div>
                    <div className="am-timeline-sub">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="am-card">
          <div className="am-card__header"><span className="am-card__title">Quick Actions</span></div>
          <div className="am-card__body">
            <div className="am-action-grid">
              {[
                { icon: UserPlus,       label: 'Allocate' },
                { icon: ArrowRightLeft, label: 'Transfer', active: true },
                { icon: RotateCcw,      label: 'Return' },
                { icon: Wrench,         label: 'Maintain' },
                { icon: QrCode,         label: 'QR Label' },
                { icon: Printer,        label: 'Print Slip' },
              ].map((a) => (
                <button key={a.label} className={`am-action-tile ${a.active ? 'am-action-tile--active' : ''}`}>
                  <a.icon size={17} style={{ color: a.active ? 'var(--shed-500)' : 'var(--muted)' }} />
                  <span className="am-action-tile__label">{a.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AssetAllocation;
