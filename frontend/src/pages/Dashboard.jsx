import React from 'react';
import {
  AlertTriangle, Laptop, Calendar, Wrench, Package,
  ArrowLeftRight, TrendingUp, Clock, Plus, BarChart3,
  CheckCircle2, RefreshCw, Users, Activity, ChevronRight
} from 'lucide-react';

const stats = [
  { label: 'Available Assets',    value: '128', delta: '+4 this week',   icon: Package,       cls: 'stat-card--green',  iconBg: 'rgba(5,150,105,0.10)',  iconClr: '#059669' },
  { label: 'Allocated',           value: '76',  delta: '+2 today',       icon: Users,         cls: 'stat-card--blue',   iconBg: 'rgba(37,99,235,0.10)',  iconClr: '#2563EB' },
  { label: 'In Maintenance',      value: '4',   delta: '−1 resolved',    icon: Wrench,        cls: 'stat-card--amber',  iconBg: 'rgba(217,119,6,0.10)',  iconClr: '#D97706' },
  { label: 'Active Bookings',     value: '9',   delta: '3 ending today', icon: Calendar,      cls: 'stat-card--navy',   iconBg: 'rgba(59,82,142,0.10)', iconClr: 'var(--shed-500)' },
  { label: 'Pending Transfers',   value: '3',   delta: 'Needs review',   icon: ArrowLeftRight, cls: 'stat-card--amber', iconBg: 'rgba(217,119,6,0.10)',  iconClr: '#D97706' },
  { label: 'Upcoming Returns',    value: '12',  delta: 'Next 7 days',    icon: RefreshCw,     cls: 'stat-card--navy',   iconBg: 'rgba(59,82,142,0.10)', iconClr: 'var(--shed-500)' },
];

const activity = [
  { icon: Laptop,        iconBg: 'rgba(59,82,142,0.10)',  iconClr: 'var(--shed-500)', text: 'Laptop AF-0114 allocated to Priya Shah — IT Dept',  time: 'just now',    badge: 'allocated'   },
  { icon: Calendar,      iconBg: 'rgba(5,150,105,0.10)',  iconClr: '#059669',         text: 'Room B2 booking confirmed — 2:00–3:00 PM',           time: '15 mins ago', badge: 'available'   },
  { icon: Wrench,        iconBg: 'rgba(217,119,6,0.10)',  iconClr: '#D97706',         text: 'Projector AF-0062 maintenance resolved',             time: '1 hour ago',  badge: 'maintenance' },
  { icon: ArrowLeftRight,iconBg: 'rgba(37,99,235,0.10)',  iconClr: '#2563EB',         text: 'Asset AF-0089 transfer approved — Finance → HR',     time: '2 hours ago', badge: 'allocated'   },
];

const healthBars = [
  { label: 'Available',   count: 128, pct: 61, clr: 'var(--clr-available)'   },
  { label: 'Allocated',   count: 76,  pct: 36, clr: 'var(--clr-allocated)'   },
  { label: 'Maintenance', count: 4,   pct: 2,  clr: 'var(--clr-maintenance)' },
  { label: 'Retired',     count: 3,   pct: 1,  clr: 'var(--clr-retired)'     },
];

const Dashboard = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

    {/* Header row */}
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
      <div>
        <h1 className="page-title">Today's Overview</h1>
        <p className="page-subtitle">Saturday, 12 July 2026 · AssetFlow Enterprise</p>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="btn btn-amber"><Plus size={14} /> Register Asset</button>
        <button className="btn btn-primary"><Calendar size={14} /> Book Resource</button>
        <button className="btn btn-secondary"><BarChart3 size={14} /> Reports</button>
      </div>
    </div>

    {/* Alert */}
    <div className="alert alert-warning">
      <AlertTriangle size={17} style={{ flexShrink: 0, color: '#D97706' }} />
      <span><strong>3 assets overdue for return</strong> — flagged for follow-up.</span>
      <button className="btn btn-sm btn-secondary" style={{ marginLeft: 'auto' }}>Review</button>
    </div>

    {/* Stats grid */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 14 }}>
      {stats.map((s, i) => (
        <div key={i} className={`stat-card ${s.cls}`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="stat-label">{s.label}</span>
            <div className="stat-icon" style={{ background: s.iconBg }}>
              <s.icon size={17} style={{ color: s.iconClr }} />
            </div>
          </div>
          <div className="stat-value">{s.value}</div>
          <div className="stat-delta"><TrendingUp size={11} />{s.delta}</div>
        </div>
      ))}
    </div>

    {/* Bottom row */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18, alignItems: 'start' }}>

      {/* Activity Feed */}
      <div className="card-flat">
        <div className="section-header">
          <span className="section-title">Recent Activity</span>
          <button className="btn btn-ghost btn-sm">View all <ChevronRight size={13} /></button>
        </div>
        <div className="activity-feed">
          {activity.map((a, i) => (
            <div key={i} className="activity-row">
              <div className="activity-icon" style={{ background: a.iconBg }}>
                <a.icon size={17} style={{ color: a.iconClr }} />
              </div>
              <div className="activity-text">
                <div className="activity-main">{a.text}</div>
                <div className="activity-time"><Clock size={10} style={{ display: 'inline', marginRight: 3 }} />{a.time}</div>
              </div>
              <span className={`badge badge-${a.badge}`}><span className="badge-dot" />{a.badge}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Asset Health */}
      <div className="card-flat" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="section-header" style={{ marginBottom: 0 }}>
          <span className="section-title">Asset Health</span>
          <Activity size={15} style={{ color: 'var(--muted)' }} />
        </div>

        {healthBars.map((b) => (
          <div key={b.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-soft)' }}>{b.label}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>
                {b.count}
                <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 400, marginLeft: 4 }}>/211</span>
              </span>
            </div>
            <div style={{ height: 5, background: 'var(--shed-100)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${b.pct}%`, background: b.clr, borderRadius: 99, transition: 'width 1.2s ease' }} />
            </div>
          </div>
        ))}

        <div className="divider" style={{ margin: '2px 0' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <CheckCircle2 size={15} style={{ color: 'var(--clr-available)' }} />
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--ink)' }}>97%</strong> assets in healthy state
          </span>
        </div>
      </div>
    </div>

  </div>
);

export default Dashboard;
