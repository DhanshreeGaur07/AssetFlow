import React from 'react';
import StateRibbon from './StateRibbon';

const KanbanCard = ({ title, state, assignee, age }) => {
  return (
    <div className="card" style={{ padding: '16px', marginBottom: '12px', cursor: 'grab' }}>
      <h4 style={{ margin: '0 0 12px 0', fontSize: '14px' }}>{title}</h4>
      
      <div style={{ marginBottom: '16px' }}>
        <StateRibbon state={state} label={state.charAt(0).toUpperCase() + state.slice(1).replace('-', ' ')} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
        <span className="text-secondary" style={{ fontSize: '13px' }}>{assignee}</span>
        <span className="text-secondary text-mono" style={{ fontSize: '12px' }}>{age}</span>
      </div>
    </div>
  );
};

export default KanbanCard;
