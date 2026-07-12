import React, { useState } from 'react';
import styles from './Maintenance.module.css';
import KanbanBoard from './KanbanBoard';
import NewTaskModal from './NewTaskModal';
import { Wrench, Clock, CheckCircle2, AlertTriangle, TrendingUp, Plus } from 'lucide-react';
import '../assetPages.css';

const kpis = [
  { label: 'Open Tasks',      value: '12', delta: '+2 this week',    icon: Wrench,        cls: 'am-kpi--amber',  iconBg: 'rgba(217,119,6,0.10)',  iconClr: '#D97706' },
  { label: 'In Progress',     value: '5',  delta: 'Actively working', icon: Clock,         cls: 'am-kpi--blue',   iconBg: 'rgba(37,99,235,0.10)',  iconClr: '#2563EB' },
  { label: 'Resolved Today',  value: '3',  delta: 'Great progress',  icon: CheckCircle2,  cls: 'am-kpi--green',  iconBg: 'rgba(5,150,105,0.10)',  iconClr: '#059669' },
  { label: 'Overdue',         value: '2',  delta: 'Needs attention',  icon: AlertTriangle, cls: 'am-kpi--red',    iconBg: 'rgba(220,38,38,0.10)', iconClr: '#DC2626' },
];

const Maintenance = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="am-page">

      {/* Header */}
      <div className="am-page-header">
        <div>
          <h1 className="am-page-title">Maintenance Management</h1>
          <p className="am-page-subtitle">Track and manage asset maintenance lifecycles on a visual Kanban board.</p>
        </div>
        <div className="am-header-actions">
          <button className="btn btn-amber" onClick={() => setIsModalOpen(true)}>
            <Plus size={14} /> New Task
          </button>
        </div>
      </div>

      {/* KPI strip */}
      <div className="am-kpi-grid">
        {kpis.map((k, i) => (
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

      {/* Kanban Board */}
      <div className={styles.container} style={{ height: 'auto', minHeight: 500, borderRadius: 14, border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        <div className={styles.content}>
          <KanbanBoard />
        </div>
        <div className={styles.statusBar}>
          <p className={styles.statusText}>
            ℹ Approving a card moves the asset to "Under Maintenance". Resolving it marks the asset as Available.
          </p>
        </div>
      </div>

      <NewTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Maintenance;
