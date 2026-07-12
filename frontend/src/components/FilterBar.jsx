import React from 'react';
import { Search, Filter } from 'lucide-react';

const FilterBar = ({ onSearch, resultCount }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
      borderBottom: 'none'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
        <div style={{ position: 'relative', width: '320px' }}>
          <Search size={18} color="var(--slate-600)" style={{ position: 'absolute', left: '12px', top: '10px' }} />
          <input 
            type="text" 
            placeholder="Search by tag, name, or location..." 
            className="input-field"
            style={{ paddingLeft: '40px', paddingRight: '12px', paddingBottom: '8px', paddingTop: '8px' }}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-secondary" style={{ padding: '8px 12px' }}>
          <Filter size={16} /> Filter
        </button>
      </div>
      <div className="text-secondary" style={{ fontSize: '13px' }}>
        Showing <strong>{resultCount}</strong> results
      </div>
    </div>
  );
};

export default FilterBar;
