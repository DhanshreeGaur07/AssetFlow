import React, { useState } from 'react';
import FilterBar from '../components/FilterBar';
import StateRibbon from '../components/StateRibbon';
import { Plus } from 'lucide-react';

const mockAssets = [
  { id: 1, tag: 'AF-0114', name: 'MacBook Pro M2', category: 'Electronics', status: 'Allocated', location: 'Floor 3, Desk 12' },
  { id: 2, tag: 'AF-0115', name: 'Dell UltraSharp 27"', category: 'Electronics', status: 'Available', location: 'Storage Room B' },
  { id: 3, tag: 'AF-0043', name: 'Sony Projector', category: 'Equipment', status: 'Maintenance', location: 'IT Repair Center' },
  { id: 4, tag: 'AF-0229', name: 'Ergo Chair V2', category: 'Furniture', status: 'Blocked', location: 'Missing' },
  { id: 5, tag: 'AF-0012', name: 'Ford Transit Van', category: 'Vehicles', status: 'Allocated', location: 'On Route' },
];

const AssetDirectory = () => {
  const [search, setSearch] = useState('');

  const filteredAssets = mockAssets.filter(asset => 
    asset.name.toLowerCase().includes(search.toLowerCase()) || 
    asset.tag.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Asset Directory</h1>
          <p className="text-secondary">Central registry of all physical assets and resources.</p>
        </div>
        <button className="btn btn-primary"><Plus size={18} /> Register Asset</button>
      </div>

      <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <FilterBar onSearch={setSearch} resultCount={filteredAssets.length} />
        
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '15%' }}>Asset Tag</th>
              <th style={{ width: '30%' }}>Name</th>
              <th style={{ width: '20%' }}>Category</th>
              <th style={{ width: '20%' }}>Status</th>
              <th style={{ width: '15%' }}>Location</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssets.map(asset => {
              // Map text status to our 6-state system
              let stateCode = 'inactive';
              if (asset.status === 'Available') stateCode = 'available';
              if (asset.status === 'Allocated') stateCode = 'allocated';
              if (asset.status === 'Maintenance') stateCode = 'maintenance';
              if (asset.status === 'Blocked') stateCode = 'blocked';

              return (
                <tr key={asset.id} style={{ cursor: 'pointer' }}>
                  <td className="text-mono">{asset.tag}</td>
                  <td style={{ fontWeight: '500' }}>{asset.name}</td>
                  <td className="text-secondary">{asset.category}</td>
                  <td>
                    <StateRibbon state={stateCode} label={asset.status} />
                  </td>
                  <td className="text-secondary">{asset.location}</td>
                </tr>
              );
            })}
            
            {filteredAssets.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '48px', color: 'var(--slate-600)' }}>
                  No assets found matching "{search}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default AssetDirectory;
