import React, { useState } from 'react';
import InlineConflict from '../components/InlineConflict';
import StateRibbon from '../components/StateRibbon';
import { ArrowRight } from 'lucide-react';

const AssetAllocation = () => {
  const [assetId, setAssetId] = useState('AF-0114');
  const [showConflict, setShowConflict] = useState(false);

  const handleAllocate = (e) => {
    e.preventDefault();
    // Simulate conflict rule check
    if (assetId.toUpperCase() === 'AF-0114') {
      setShowConflict(true);
    } else {
      setShowConflict(false);
      alert('Asset allocated successfully!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div>
        <h1>Allocation & Transfer</h1>
        <p className="text-secondary">Assign assets to employees or initiate transfer requests.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>
        <div className="card" style={{ gridColumn: 'span 6' }}>
          <h3 style={{ marginBottom: '24px' }}>Allocate Asset</h3>
          
          {showConflict && (
            <InlineConflict 
              message={`${assetId} is already allocated to Priya Shah.`}
              actionLabel="Request Transfer"
              onAction={() => alert('Transfer request initiated')}
            />
          )}

          <form onSubmit={handleAllocate}>
            <div className="form-group">
              <label className="form-label">Asset Tag</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g. AF-0001" 
                value={assetId}
                onChange={(e) => setAssetId(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Assign To</label>
              <select className="input-field">
                <option>Raj Patel</option>
                <option>Priya Shah</option>
                <option>John Doe</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Expected Return Date (Optional)</label>
              <input type="date" className="input-field" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Confirm Allocation
            </button>
          </form>
        </div>

        <div className="card" style={{ gridColumn: 'span 6' }}>
          <h3 style={{ marginBottom: '16px' }}>Allocation History</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '11px', top: '16px', bottom: '16px', width: '2px', background: 'var(--border)' }}></div>
            
            <div style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--status-allocated)', border: '4px solid var(--surface)' }}></div>
              <div>
                <p style={{ fontWeight: '500', margin: 0 }}>Allocated to Priya Shah</p>
                <p className="text-secondary" style={{ fontSize: '13px' }}>12 Oct 2026</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--status-available)', border: '4px solid var(--surface)' }}></div>
              <div>
                <p style={{ fontWeight: '500', margin: 0 }}>Returned by Raj Patel</p>
                <p className="text-secondary" style={{ fontSize: '13px' }}>10 Oct 2026</p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default AssetAllocation;
