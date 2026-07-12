import React, { useState } from 'react';
import { Users, LayoutGrid, UserPlus } from 'lucide-react';
import StateRibbon from '../components/StateRibbon';

const OrganizationSetup = () => {
  const [activeTab, setActiveTab] = useState('departments');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <h1>Organization Setup</h1>
          <span className="badge badge-info">Admin Only</span>
        </div>
        <p className="text-secondary">Maintain the master data for departments, categories, and employees.</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid var(--border)', marginBottom: '8px' }}>
        <button 
          onClick={() => setActiveTab('departments')}
          style={{ 
            background: 'none', border: 'none', 
            padding: '12px 0', 
            color: activeTab === 'departments' ? 'var(--interactive)' : 'var(--slate-600)',
            fontWeight: activeTab === 'departments' ? '600' : '500',
            borderBottom: activeTab === 'departments' ? '2px solid var(--interactive)' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          <LayoutGrid size={18} /> Departments
        </button>
        <button 
          onClick={() => setActiveTab('categories')}
          style={{ 
            background: 'none', border: 'none', 
            padding: '12px 0', 
            color: activeTab === 'categories' ? 'var(--interactive)' : 'var(--slate-600)',
            fontWeight: activeTab === 'categories' ? '600' : '500',
            borderBottom: activeTab === 'categories' ? '2px solid var(--interactive)' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          <LayoutGrid size={18} /> Categories
        </button>
        <button 
          onClick={() => setActiveTab('employees')}
          style={{ 
            background: 'none', border: 'none', 
            padding: '12px 0', 
            color: activeTab === 'employees' ? 'var(--interactive)' : 'var(--slate-600)',
            fontWeight: activeTab === 'employees' ? '600' : '500',
            borderBottom: activeTab === 'employees' ? '2px solid var(--interactive)' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          <Users size={18} /> Employee Directory
        </button>
      </div>

      {/* Content Area */}
      <div className="card">
        {activeTab === 'departments' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ margin: 0 }}>Departments</h3>
              <button className="btn btn-primary"><UserPlus size={16} /> Add Department</button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Department Name</th>
                  <th>Head</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: '500' }}>Engineering</td>
                  <td className="text-secondary">Priya Shah</td>
                  <td><StateRibbon state="available" label="Active" /></td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '500' }}>Operations</td>
                  <td className="text-secondary">Raj Patel</td>
                  <td><StateRibbon state="available" label="Active" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'categories' && (
           <div style={{ color: 'var(--slate-600)', padding: '32px', textAlign: 'center' }}>
             Category management interface will appear here.
           </div>
        )}
        
        {activeTab === 'employees' && (
           <div style={{ color: 'var(--slate-600)', padding: '32px', textAlign: 'center' }}>
             Employee directory and role promotion interface will appear here.
           </div>
        )}
      </div>

    </div>
  );
};

export default OrganizationSetup;
