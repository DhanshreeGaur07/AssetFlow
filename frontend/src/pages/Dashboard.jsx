import React from 'react';
import { Monitor, Calendar, Tool, AlertCircle, Plus, FileText, Settings } from 'lucide-react';
import StateRibbon from '../components/StateRibbon';
import ActivityFeedRow from '../components/ActivityFeedRow';
import InlineConflict from '../components/InlineConflict';

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Operations Overview</h1>
          <p className="text-secondary">Real-time snapshot of your organization's assets.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-primary"><Plus size={18} /> Register Asset</button>
          <button className="btn btn-secondary"><Calendar size={18} /> Book Resource</button>
          <button className="btn btn-secondary"><Tool size={18} /> Raise Request</button>
        </div>
      </div>

      {/* Critical Alerts */}
      <InlineConflict 
        message="3 assets are overdue for return. Action is required."
        actionLabel="View Overdue Returns"
        onAction={() => console.log('view')}
      />

      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <StateRibbon state="available" label="Available" className="mb-2" />
          <h2 style={{ fontSize: '32px', margin: '8px 0' }}>128</h2>
          <p className="text-secondary" style={{ fontSize: '13px' }}>3 below reorder threshold</p>
        </div>
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <StateRibbon state="allocated" label="Allocated" className="mb-2" />
          <h2 style={{ fontSize: '32px', margin: '8px 0' }}>76</h2>
          <p className="text-secondary" style={{ fontSize: '13px' }}>14 transfers pending</p>
        </div>
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <StateRibbon state="maintenance" label="In Maintenance" className="mb-2" />
          <h2 style={{ fontSize: '32px', margin: '8px 0' }}>12</h2>
          <p className="text-secondary" style={{ fontSize: '13px' }}>2 high priority</p>
        </div>
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <StateRibbon state="blocked" label="Missing / Damaged" className="mb-2" />
          <h2 style={{ fontSize: '32px', margin: '8px 0' }}>4</h2>
          <p className="text-secondary" style={{ fontSize: '13px' }}>From recent audit</p>
        </div>
      </div>

      {/* Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>
        <div className="card" style={{ gridColumn: 'span 8' }}>
          <h3 style={{ marginBottom: '16px' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <ActivityFeedRow 
              icon={<Monitor size={18} />} 
              state="allocated" 
              title="Laptop AF-0114" 
              action="Allocated to Priya Shah (Engineering)" 
              time="10 mins ago" 
            />
            <ActivityFeedRow 
              icon={<Calendar size={18} />} 
              state="blocked" 
              title="Room B2 - Overlap Blocked" 
              action="System prevented booking overlap for Raj Patel" 
              time="1 hr ago" 
            />
            <ActivityFeedRow 
              icon={<Tool size={18} />} 
              state="maintenance" 
              title="Projector AF-0043" 
              action="Maintenance request approved by Asset Manager" 
              time="2 hrs ago" 
            />
            <ActivityFeedRow 
              icon={<AlertCircle size={18} />} 
              state="blocked" 
              title="Audit Discrepancy" 
              action="AF-0229 marked as missing during Q3 Audit" 
              time="5 hrs ago" 
            />
          </div>
          <button className="btn btn-secondary" style={{ width: '100%', marginTop: '16px', border: 'none' }}>
            View all activity
          </button>
        </div>
        
        <div className="card" style={{ gridColumn: 'span 4' }}>
          <h3 style={{ marginBottom: '16px' }}>Quick Links</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', padding: '12px' }}>
              <FileText size={18} /> View Q3 Audit Report
            </button>
            <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', padding: '12px' }}>
              <Settings size={18} /> Organization Settings
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
