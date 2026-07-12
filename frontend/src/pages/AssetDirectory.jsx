import React, { useState } from 'react';
import {
  Search, Filter, ChevronDown, Download, Upload, QrCode,
  RotateCcw, Package, CheckCircle, Wrench, Layers,
  MoreVertical, Eye, Edit2, UserPlus, ArrowRightLeft, Archive,
  TrendingUp, Plus
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import RegisterAssetModal from '../components/RegisterAssetModal';
import './assetPages.css';

const donutData = [
  { name: 'IT Equipment', value: 450 },
  { name: 'Furniture',    value: 300 },
  { name: 'Vehicles',     value: 50  },
  { name: 'Office',       value: 100 },
];
const donutColors = ['#3B528E', '#5B6FA3', '#F59E0B', '#FBBF24'];

const lineData = [
  { month: 'Jan', allocated: 400 },
  { month: 'Feb', allocated: 430 },
  { month: 'Mar', allocated: 448 },
  { month: 'Apr', allocated: 470 },
  { month: 'May', allocated: 510 },
  { month: 'Jun', allocated: 540 },
];

const assets = [
  { tag: 'AF-0012', name: 'Dell Latitude 7440',  category: 'Electronics', dept: 'IT',         assigned: 'Priya Shah',   status: 'Allocated',   location: 'Bengaluru' },
  { tag: 'AF-0062', name: 'Epson Projector',      category: 'Electronics', dept: 'Operations', assigned: '—',            status: 'Maintenance', location: 'HQ Floor 2' },
  { tag: 'AF-0201', name: 'Office Chair',          category: 'Furniture',   dept: 'HR',         assigned: '—',            status: 'Available',   location: 'Warehouse' },
  { tag: 'AF-0317', name: 'MacBook Pro',           category: 'Electronics', dept: 'Design',     assigned: 'Rahul Kumar',  status: 'Allocated',   location: 'Mumbai' },
  { tag: 'AF-0445', name: 'Canon DSLR',            category: 'Equipment',   dept: 'Marketing',  assigned: '—',            status: 'Available',   location: 'Studio' },
];

const filters = ['Category', 'Status', 'Department', 'Location', 'Asset Type', 'Assigned To', 'Vendor'];

const statusMap = {
  Available:   'am-status--available',
  Allocated:   'am-status--allocated',
  Maintenance: 'am-status--maintenance',
  Retired:     'am-status--retired',
};

const AssetDirectory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="am-page">

      {/* Header */}
      <div className="am-page-header">
        <div>
          <h1 className="am-page-title">Asset Directory</h1>
          <p className="am-page-subtitle">Register, search, allocate and manage all organizational assets.</p>
        </div>
        <div className="am-header-actions">
          <button className="btn btn-secondary btn-sm"><Download size={14} /> Export CSV</button>
          <button className="btn btn-secondary btn-sm"><Upload size={14} /> Import</button>
          <button className="btn btn-amber" onClick={() => setIsModalOpen(true)}>
            <Plus size={14} /> Register Asset
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="am-kpi-grid">
        {[
          { label: 'Total Assets',  value: '1,248', delta: '+12 this month', icon: Package,      cls: 'am-kpi--navy',  iconBg: 'rgba(59,82,142,0.10)', iconClr: 'var(--shed-500)' },
          { label: 'Allocated',     value: '892',   delta: '+5 today',       icon: CheckCircle,  cls: 'am-kpi--blue',  iconBg: 'rgba(37,99,235,0.10)', iconClr: '#2563EB' },
          { label: 'Maintenance',   value: '34',    delta: '2 urgent',       icon: Wrench,       cls: 'am-kpi--amber', iconBg: 'rgba(217,119,6,0.10)', iconClr: '#D97706' },
          { label: 'Available',     value: '322',   delta: 'Ready to use',   icon: Layers,       cls: 'am-kpi--green', iconBg: 'rgba(5,150,105,0.10)', iconClr: '#059669' },
        ].map((k, i) => (
          <div key={i} className={`am-kpi ${k.cls}`}>
            <div className="am-kpi__top">
              <span className="am-kpi__label">{k.label}</span>
              <div className="am-kpi__icon" style={{ background: k.iconBg }}>
                <k.icon size={16} style={{ color: k.iconClr }} />
              </div>
            </div>
            <div className="am-kpi__value">{k.value}</div>
            <div className="am-kpi__delta"><TrendingUp size={11} />{k.delta}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="am-filters">
        <div className="am-filter-row">
          <div className="am-search">
            <Search size={15} className="am-search__icon" />
            <input
              className="am-search__input"
              type="text"
              placeholder="Search by asset tag, name, serial number, QR code…"
            />
          </div>
          <button className="btn btn-secondary btn-sm"><QrCode size={14} /> QR Scanner</button>
          <button className="btn btn-secondary btn-sm"><Filter size={14} /> Filters</button>
        </div>
        <div className="am-filter-chips">
          <Filter size={14} style={{ color: 'var(--muted)', flexShrink: 0 }} />
          {filters.map((f) => (
            <button key={f} className="am-chip">
              {f} <ChevronDown size={12} />
            </button>
          ))}
          <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 4px' }} />
          <button className="am-chip-reset"><RotateCcw size={12} /> Reset</button>
        </div>
      </div>

      {/* Table */}
      <div className="am-card">
        <div className="am-card__header">
          <span className="am-card__title">All Assets</span>
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>1,248 entries</span>
        </div>
        <div className="am-table-wrap">
          <table className="am-table">
            <thead>
              <tr>
                <th><input type="checkbox" style={{ accentColor: 'var(--shed-500)' }} /></th>
                <th>Asset Tag</th>
                <th>Asset Name</th>
                <th>Category</th>
                <th>Department</th>
                <th>Assigned To</th>
                <th>Status</th>
                <th>Location</th>
                <th style={{ textAlign: 'right', width: 52 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((row, i) => (
                <tr key={i}>
                  <td><input type="checkbox" style={{ accentColor: 'var(--shed-500)' }} /></td>
                  <td><span className="am-table__tag">{row.tag}</span></td>
                  <td className="am-table__name">{row.name}</td>
                  <td className="am-table__muted">{row.category}</td>
                  <td className="am-table__muted">{row.dept}</td>
                  <td>{row.assigned}</td>
                  <td>
                    <span className={`am-status ${statusMap[row.status] || ''}`}>{row.status}</span>
                  </td>
                  <td className="am-table__muted">{row.location}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="am-row-menu" style={{ display: 'inline-block' }}>
                      <button className="am-row-menu__btn"><MoreVertical size={16} /></button>
                      <div className="am-row-menu__dropdown">
                        <button className="am-menu-item"><Eye size={13} /> View</button>
                        <button className="am-menu-item"><Edit2 size={13} /> Edit</button>
                        <button className="am-menu-item"><UserPlus size={13} /> Allocate</button>
                        <button className="am-menu-item"><ArrowRightLeft size={13} /> Transfer</button>
                        <button className="am-menu-item"><QrCode size={13} /> QR Label</button>
                        <button className="am-menu-item"><Wrench size={13} /> Maintenance</button>
                        <div className="am-menu-divider" />
                        <button className="am-menu-item am-menu-item--danger"><Archive size={13} /> Archive</button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="am-card__footer">
          <div className="am-pagination">
            <span>Showing 1–5 of 1,248</span>
            <div className="am-pagination__pages">
              <button className="am-page-btn">‹ Prev</button>
              <button className="am-page-btn am-page-btn--active">1</button>
              <button className="am-page-btn">2</button>
              <button className="am-page-btn">3</button>
              <span style={{ color: 'var(--muted)', padding: '0 4px' }}>…</span>
              <button className="am-page-btn">Next ›</button>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="am-card">
          <div className="am-card__header"><span className="am-card__title">Category Distribution</span></div>
          <div className="am-card__body" style={{ height: 220, padding: '14px 22px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donutData} innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                  {donutData.map((_, i) => <Cell key={i} fill={donutColors[i % donutColors.length]} />)}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="am-card">
          <div className="am-card__header"><span className="am-card__title">Allocation Trend</span></div>
          <div className="am-card__body" style={{ height: 220, padding: '14px 22px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 5, right: 14, left: -20, bottom: 5 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8494BE', fontSize: 11 }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8494BE', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }}
                />
                <Line type="monotone" dataKey="allocated" stroke="var(--shed-500)" strokeWidth={2.5}
                  dot={{ r: 4, fill: 'var(--shed-500)', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <RegisterAssetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default AssetDirectory;
