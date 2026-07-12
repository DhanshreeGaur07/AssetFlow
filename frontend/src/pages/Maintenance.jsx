import React from 'react';
import KanbanCard from '../components/KanbanCard';
import { Plus } from 'lucide-react';
import StateRibbon from '../components/StateRibbon';

const Maintenance = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Maintenance Management</h1>
          <p className="text-secondary">Track repair requests through the approval and resolution workflow.</p>
        </div>
        <button className="btn btn-primary"><Plus size={18} /> Raise Request</button>
      </div>

      <div style={{ display: 'flex', gap: '24px', flex: 1, overflowX: 'auto', paddingBottom: '12px' }}>
        
        {/* Column: Pending */}
        <div style={{ minWidth: '300px', flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <StateRibbon state="maintenance" label="Pending Approval" />
            <span className="badge" style={{ background: 'var(--canvas)' }}>2</span>
          </div>
          <div style={{ flex: 1 }}>
            <KanbanCard title="Projector AF-0043 Lens Issue" state="maintenance" assignee="Unassigned" age="2 hrs" />
            <KanbanCard title="Chair AF-0229 Broken Wheel" state="maintenance" assignee="Unassigned" age="1 day" />
          </div>
        </div>

        {/* Column: Approved / In Progress */}
        <div style={{ minWidth: '300px', flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <StateRibbon state="allocated" label="In Progress" />
            <span className="badge" style={{ background: 'var(--canvas)' }}>1</span>
          </div>
          <div style={{ flex: 1 }}>
            <KanbanCard title="Laptop AF-0112 Screen Replacement" state="allocated" assignee="Tech: Alex Wong" age="3 days" />
          </div>
        </div>

        {/* Column: Resolved */}
        <div style={{ minWidth: '300px', flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <StateRibbon state="available" label="Resolved" />
            <span className="badge" style={{ background: 'var(--canvas)' }}>1</span>
          </div>
          <div style={{ flex: 1 }}>
            <KanbanCard title="Printer AF-0099 Paper Jam" state="available" assignee="Tech: Sarah Lee" age="5 days" />
          </div>
        </div>

      </div>

    </div>
  );
};

export default Maintenance;
