import React from 'react';
import { 
  Package, CheckCircle, Wrench, RotateCcw, Users, Building, Calendar, 
  Activity, MoreVertical, Search, Download, FileText, Plus, Database, 
  HardDrive, Cpu, MemoryStick, Mail, ShieldCheck, Clock, Server
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer 
} from 'recharts';

const donutData = [
  { name: 'IT Equipment', value: 400 },
  { name: 'Furniture', value: 300 },
  { name: 'Vehicles', value: 50 },
  { name: 'Lab Equipment', value: 150 },
  { name: 'Office Equipment', value: 100 },
  { name: 'Others', value: 50 },
];
const donutColors = ['#008CC7', '#0284c7', '#0369a1', '#075985', '#0c4a6e', '#bae6fd'];

const barData = [
  { name: 'IT', utilization: 92 },
  { name: 'HR', utilization: 65 },
  { name: 'Finance', utilization: 78 },
  { name: 'Ops', utilization: 85 },
  { name: 'Marketing', utilization: 54 },
  { name: 'Admin', utilization: 40 },
];

const AdminDashboard = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-background">
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="font-display font-bold text-[32px] md:text-[40px] text-content leading-tight">
              Admin Dashboard
            </h1>
            <p className="text-secondary mt-1 text-[15px]">
              Manage your organization's assets, users, permissions, and operational health.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-secondary text-[14px] font-medium mr-2">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <button className="h-[40px] px-4 bg-white border border-border text-content text-[14px] font-medium rounded hover:bg-btn-secondary-bg transition-colors flex items-center gap-2">
              <Download size={16} /> Export Reports
            </button>
            <button className="h-[40px] px-4 bg-primary text-white text-[14px] font-medium rounded hover:bg-content transition-colors flex items-center gap-2">
              <FileText size={16} /> Generate Report
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Assets', value: '14,286', sub: '+5.2% this month', icon: Package, trend: 'up' },
            { label: 'Active Assets', value: '11,402', sub: '80% utilization', icon: CheckCircle, trend: 'up' },
            { label: 'Assets in Maintenance', value: '345', sub: '-12% vs last month', icon: Wrench, trend: 'down' },
            { label: 'Pending Returns', value: '89', sub: 'Action required', icon: RotateCcw, trend: 'neutral' },
            { label: 'Registered Employees', value: '2,450', sub: '+12 this week', icon: Users, trend: 'up' },
            { label: 'Departments', value: '16', sub: 'All active', icon: Building, trend: 'neutral' },
            { label: 'Today\'s Bookings', value: '428', sub: 'High volume', icon: Calendar, trend: 'up' },
            { label: 'System Uptime', value: '99.99%', sub: 'Last 30 days', icon: Activity, trend: 'up' },
          ].map((kpi, i) => (
            <div key={i} className="bg-white border border-border rounded-lg p-5 flex flex-col justify-between h-[120px] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-sm transition-shadow">
              <div className="flex justify-between items-start">
                <span className="text-secondary text-[13px] font-medium uppercase tracking-wide">
                  {kpi.label}
                </span>
                <kpi.icon size={18} className="text-secondary opacity-50" />
              </div>
              <div>
                <div className="text-content text-[32px] font-bold leading-none font-mono tracking-tight mb-1">
                  {kpi.value}
                </div>
                <div className={`text-[12px] font-medium ${kpi.trend === 'up' ? 'text-green-600' : kpi.trend === 'down' ? 'text-danger' : 'text-secondary'}`}>
                  {kpi.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Organization Overview (Charts) */}
        <h2 className="font-display font-bold text-[22px] text-content mb-4">Organization Overview</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-border rounded-lg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <h3 className="font-semibold text-[16px] text-content mb-6">Asset Distribution</h3>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={donutData} innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={donutColors[index % donutColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip cursor={{fill: 'transparent'}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white border border-border rounded-lg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <h3 className="font-semibold text-[16px] text-content mb-6">Department Utilization (%)</h3>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                  <Tooltip cursor={{fill: '#F3F4F6'}} />
                  <Bar dataKey="utilization" fill="#008CC7" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 className="font-display font-bold text-[22px] text-content mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            'Register Asset', 'Add Employee', 'Create Department', 'Assign Asset', 
            'Approve Requests', 'Generate QR Labels', 'Import Assets', 'Export Inventory'
          ].map((action, i) => (
            <button key={i} className="bg-white border border-border rounded-lg p-4 flex items-center gap-3 hover:bg-sidebar-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-left">
              <div className="w-[32px] h-[32px] rounded bg-sidebar-active flex items-center justify-center flex-shrink-0">
                <Plus size={16} className="text-primary" />
              </div>
              <span className="font-medium text-[14px] text-content leading-tight">{action}</span>
            </button>
          ))}
        </div>

        {/* Pending Approvals Table */}
        <h2 className="font-display font-bold text-[22px] text-content mb-4">Pending Approvals</h2>
        <div className="bg-white border border-border rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-sidebar-active text-[12px] uppercase tracking-wider text-secondary border-b border-border">
                  <th className="px-6 py-4 font-semibold">Employee</th>
                  <th className="px-6 py-4 font-semibold">Department</th>
                  <th className="px-6 py-4 font-semibold">Requested Asset</th>
                  <th className="px-6 py-4 font-semibold">Priority</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-[14px] text-content">
                {[
                  { emp: 'Sarah Jenkins', dept: 'Marketing', asset: 'MacBook Pro 16"', prio: 'High', status: 'Pending' },
                  { emp: 'David Chen', dept: 'Engineering', asset: 'Dell UltraSharp 32"', prio: 'Medium', status: 'Pending' },
                  { emp: 'Amanda Ross', dept: 'Operations', asset: 'Ergonomic Chair', prio: 'Low', status: 'Pending' }
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border hover:bg-sidebar-hover transition-colors">
                    <td className="px-6 py-4 font-medium">{row.emp}</td>
                    <td className="px-6 py-4 text-secondary">{row.dept}</td>
                    <td className="px-6 py-4 font-mono">{row.asset}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${row.prio === 'High' ? 'bg-danger-bg text-danger' : row.prio === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-sidebar-active text-secondary'}`}>
                        {row.prio}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-[12px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="text-[13px] font-medium text-emerald-600 hover:text-emerald-700 px-3 py-1 border border-emerald-200 bg-emerald-50 rounded">Approve</button>
                        <button className="text-[13px] font-medium text-danger hover:text-red-700 px-3 py-1 border border-danger bg-danger-bg rounded">Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Health */}
        <h2 className="font-display font-bold text-[22px] text-content mb-4">System Health</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: 'Database', status: 'Healthy', icon: Database, type: 'good' },
            { label: 'API', status: 'Healthy', icon: Server, type: 'good' },
            { label: 'Storage', status: '78%', icon: HardDrive, type: 'warn' },
            { label: 'CPU', status: '41%', icon: Cpu, type: 'good' },
            { label: 'Memory', status: '56%', icon: MemoryStick, type: 'good' },
            { label: 'Auth', status: 'Online', icon: ShieldCheck, type: 'good' },
          ].map((sys, i) => (
            <div key={i} className="bg-white border border-border rounded-lg p-4 flex flex-col items-center justify-center text-center shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <sys.icon size={24} className={`mb-3 ${sys.type === 'warn' ? 'text-amber-500' : 'text-emerald-500'}`} />
              <span className="text-[13px] text-secondary font-medium uppercase tracking-wider mb-1">{sys.label}</span>
              <span className={`text-[16px] font-bold ${sys.type === 'warn' ? 'text-amber-600' : 'text-emerald-600'}`}>{sys.status}</span>
            </div>
          ))}
        </div>

        {/* Recent Admin Activity */}
        <h2 className="font-display font-bold text-[22px] text-content mb-4">Recent Administrative Activity</h2>
        <div className="bg-white border border-border rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden mb-8 p-6">
          <div className="flex flex-col gap-6">
            {[
              { time: '10:42 AM', action: 'Administrator approved 14 asset requests.', actor: 'System Admin' },
              { time: '09:15 AM', action: 'System backup completed successfully.', actor: 'System Auto' },
              { time: 'Yesterday', action: 'New department "Data Science" created.', actor: 'Super Admin' },
              { time: 'Yesterday', action: 'Maintenance completed for Projector AF-0114.', actor: 'Tech Lead' },
            ].map((log, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-[32px] flex-shrink-0 text-[12px] text-secondary font-medium pt-1">
                  {log.time.split(' ')[0]}
                </div>
                <div className="flex-1 pb-6 border-l-2 border-border pl-6 relative">
                  <div className="absolute w-[10px] h-[10px] rounded-full bg-primary left-[-6px] top-[6px]"></div>
                  <p className="text-[14px] text-content font-medium mb-1">{log.action}</p>
                  <p className="text-[12px] text-secondary">By {log.actor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Admin Footer */}
      <footer className="h-[56px] bg-white border-t border-border mt-auto flex items-center justify-between px-4 lg:px-8 shrink-0">
        <div className="text-[13px] text-secondary">
          © 2026 AssetFlow Enterprise Asset Management. All rights reserved.
        </div>
        <div className="hidden md:flex items-center gap-6 text-[13px] text-secondary">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Security</a>
          <span className="font-mono bg-sidebar-active px-2 py-1 rounded text-[11px]">v2.3.1</span>
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboard;
