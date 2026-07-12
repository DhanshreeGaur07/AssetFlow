import React from 'react';
import { Download, MoreHorizontal, TrendingUp, Hourglass, AlertTriangle, Monitor, Truck, Projector, Camera, Box } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';

const utilizationData = [
  { name: 'HR', value: 45 },
  { name: 'IT', value: 65 },
  { name: 'OPS', value: 92 },
  { name: 'SALES', value: 35 },
  { name: 'MKTG', value: 42 },
  { name: 'EXEC', value: 20 },
];

const maintenanceData = [
  { name: 'JAN', value: 12 },
  { name: 'FEB', value: 15 },
  { name: 'MAR', value: 14 },
  { name: 'APR', value: 22 },
  { name: 'MAY', value: 26 },
  { name: 'JUN', value: 32 },
];

const mostUsedAssets = [
  { id: 'AF-001', icon: <Box size={18} />, name: 'Room B2', category: 'Conference Room', metric: '34 BOOKINGS/MO' },
  { id: 'AF-343', icon: <Truck size={18} />, name: 'Van AF-343', category: 'Transport Fleet', metric: '21 TRIPS/MO' },
  { id: 'AF-335', icon: <Projector size={18} />, name: 'Projector AF-335', category: 'AV Equipment', metric: '18 USES/MO' },
];

const idleAssets = [
  { id: 'AF-0301', icon: <Camera size={18} />, name: 'Camera AF-0301', department: 'Photography Dept', badge: 'UNUSED 60+ DAYS' },
  { id: 'AF-0410', icon: <Box size={18} />, name: 'Chair AF-0410', department: 'Ergonomic Seating', badge: 'UNUSED 45 DAYS' },
  { id: 'AF-0899', icon: <Monitor size={18} />, name: 'Monitor AF-0899', department: 'IT Hardware', badge: 'UNUSED 30 DAYS' },
];

const ReportCard = ({ title, icon: Icon, children, action }) => (
  <div className="bg-white border border-[#E0E3E5] rounded-xl p-6 transition-colors hover:bg-slate-50/10">
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-2">
        {Icon && <Icon size={20} className="text-secondary" />}
        <h2 className="font-semibold text-[20px] text-content">{title}</h2>
      </div>
      {action ? action : (
        <button className="text-secondary hover:text-content p-1 rounded hover:bg-slate-100 transition-colors">
          <MoreHorizontal size={20} />
        </button>
      )}
    </div>
    {children}
  </div>
);

const Reports = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-[#F7F9FB] font-sans">
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-10">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display font-semibold text-[32px] text-content leading-tight">
              Reports
            </h1>
            <p className="text-secondary mt-1 text-[16px]">
              Asset utilization and maintenance overview.
            </p>
          </div>
          
          <button className="h-[40px] px-4 bg-primary text-white text-[14px] font-medium rounded-lg hover:brightness-105 transition-all flex items-center gap-2 shadow-sm">
            <Download size={16} /> Export Report
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1: Utilization by Department */}
          <ReportCard title="Utilization by Department">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={utilizationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E3E5" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#45464D' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#45464D' }} />
                  <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: '1px solid #E0E3E5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={50}>
                    {utilizationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'OPS' ? '#000000' : '#94A3B8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ReportCard>

          {/* Card 2: Maintenance Frequency */}
          <ReportCard title="Maintenance Frequency">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={maintenanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E3E5" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#45464D' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#45464D' }} />
                  <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E0E3E5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Line type="monotone" dataKey="value" stroke="#008CC7" strokeWidth={2} dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#008CC7' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ReportCard>

          {/* Card 3: Most Used Assets */}
          <ReportCard title="Most Used Assets" icon={TrendingUp}>
            <div className="flex flex-col">
              {mostUsedAssets.map((asset, i) => (
                <div key={asset.id} className={`flex items-center justify-between h-[48px] px-3 -mx-3 rounded-md transition-colors hover:bg-slate-50 ${i !== mostUsedAssets.length - 1 ? 'border-b border-[#E0E3E5]' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="text-secondary">{asset.icon}</div>
                    <div>
                      <p className="font-medium text-[14px] text-content leading-tight">{asset.name}</p>
                      <p className="text-[12px] text-secondary leading-tight">{asset.category}</p>
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-[12px] text-content">{asset.metric}</span>
                </div>
              ))}
            </div>
          </ReportCard>

          {/* Card 4: Idle Assets */}
          <ReportCard title="Idle Assets" icon={Hourglass}>
            <div className="flex flex-col">
              {idleAssets.map((asset, i) => (
                <div key={asset.id} className={`flex items-center justify-between h-[48px] px-3 -mx-3 rounded-md transition-colors hover:bg-slate-50 ${i !== idleAssets.length - 1 ? 'border-b border-[#E0E3E5]' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="text-secondary">{asset.icon}</div>
                    <div>
                      <p className="font-medium text-[14px] text-content leading-tight">{asset.name}</p>
                      <p className="text-[12px] text-secondary leading-tight">{asset.department}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-[#ECEEF0] text-secondary text-[11px] font-semibold rounded-full tracking-wide">
                    {asset.badge}
                  </span>
                </div>
              ))}
            </div>
          </ReportCard>

        </div>

        {/* Bottom Full Width Card: Alerts */}
        <div className="bg-[#FFF1F2] border border-[#FCA5A5] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={20} className="text-[#DC2626]" />
            <h2 className="font-semibold text-[20px] text-[#991B1B]">Assets Due for Maintenance / Nearing Retirement</h2>
          </div>
          
          <div className="flex flex-col bg-white/60 rounded-lg border border-[#FCA5A5]/50 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#FCA5A5]/30 hover:bg-white/80 transition-colors">
              <div className="flex items-center gap-3">
                <Truck size={18} className="text-[#991B1B]" />
                <div>
                  <p className="font-medium text-[14px] text-content">Forklift AF-0087</p>
                  <p className="text-[12px] text-secondary">Heavy Machinery</p>
                </div>
              </div>
              <span className="px-2 py-0.5 bg-[#DC2626] text-white text-[11px] font-semibold rounded-full tracking-wide">
                SERVICE DUE IN 5 DAYS
              </span>
            </div>
            
            <div className="flex items-center justify-between p-4 hover:bg-white/80 transition-colors">
              <div className="flex items-center gap-3">
                <Monitor size={18} className="text-secondary" />
                <div>
                  <p className="font-medium text-[14px] text-content">Laptop AF-0020</p>
                  <p className="text-[12px] text-secondary">IT Hardware</p>
                </div>
              </div>
              <span className="px-2 py-0.5 bg-[#ECEEF0] text-secondary text-[11px] font-semibold rounded-full tracking-wide">
                4 YEARS OLD • NEARING RETIREMENT
              </span>
            </div>
          </div>
        </div>

      </div>
      
      {/* Footer */}
      <footer className="border-t border-[#E0E3E5] p-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[13px] text-secondary">
          <span>© 2024 AssetFlow Institutional Asset Management. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-content hover:underline">Privacy Policy</a>
            <a href="#" className="hover:text-content hover:underline">Terms of Service</a>
            <a href="#" className="hover:text-content hover:underline">Security Disclosure</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Reports;
