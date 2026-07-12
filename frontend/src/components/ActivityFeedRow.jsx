import React from 'react';
import StateRibbon from './StateRibbon';

const ActivityFeedRow = ({ icon, state, title, time, action }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '12px 0',
      borderBottom: '1px solid var(--border)'
    }}>
      <div style={{
        width: '36px', height: '36px',
        borderRadius: '50%',
        background: 'var(--canvas)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--slate-600)'
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <StateRibbon state={state} label={title} />
        </div>
        <div className="text-secondary" style={{ fontSize: '13px' }}>{action}</div>
      </div>
      <div className="text-secondary text-mono">{time}</div>
    </div>
  );
};

export default ActivityFeedRow;
