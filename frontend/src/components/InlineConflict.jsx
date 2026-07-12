import React from 'react';
import { AlertCircle } from 'lucide-react';

const InlineConflict = ({ message, actionLabel, onAction }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      background: 'rgba(214, 69, 69, 0.05)',
      border: '1px solid rgba(214, 69, 69, 0.2)',
      borderRadius: 'var(--radius-md)',
      marginBottom: '16px'
    }}>
      <AlertCircle size={20} color="var(--status-blocked)" />
      <span style={{ color: 'var(--ink)', flex: 1, fontSize: '14px', fontWeight: '500' }}>
        {message}
      </span>
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default InlineConflict;
