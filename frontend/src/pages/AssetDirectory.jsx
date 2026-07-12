import React, { useState } from 'react';
import { 
  Search, Filter, ChevronDown, Download, Upload, QrCode, RotateCcw, 
  Package, CheckCircle, Wrench, Calendar, MoreVertical, Eye, Edit2, UserPlus, 
  ArrowRightLeft, Archive
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import RegisterAssetModal from '../components/RegisterAssetModal';

const donutData = [
  { name: 'IT Equipment', value: 450 },
  { name: 'Furniture', value: 300 },
  { name: 'Vehicles', value: 50 },
  { name: 'Office', value: 100 },
];
const donutColors = ['#008CC7', '#0284c7', '#0369a1', '#075985'];

const lineData = [
  { month: 'Jan', allocated: 400 },
  { month: 'Feb', allocated: 430 },
  { month: 'Mar', allocated: 448 },
  { month: 'Apr', allocated: 470 },
  { month: 'May', allocated: 510 },
  { month: 'Jun', allocated: 540 },
];

const AssetDirectory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Example Data
  const assets = [
    { tag: 'AF-0012', name: 'Dell Latitude 7440', category: 'Electronics', dept: 'IT', assigned: 'Priya Shah', status: 'Allocated', location: 'Bengaluru' },
    { tag: 'AF-0062', name: 'Epson Projector', category: 'Electronics', dept: 'Operations', assigned: '—', status: 'Maintenance', location: 'HQ Floor 2' },
    { tag: 'AF-0201', name: 'Office Chair', category: 'Furniture', dept: 'HR', assigned: '—', status: 'Available', location: 'Warehouse' },
    { tag: 'AF-0317', name: 'MacBook Pro', category: 'Electronics', dept: 'Design', assigned: 'Rahul Kumar', status: 'Allocated', location: 'Mumbai' },
    { tag: 'AF-0445', name: 'Canon DSLR', category: 'Equipment', dept: 'Marketing', assigned: '—', status: 'Available', location: 'Studio' },
  ];

  const StatusChip = ({ status }) => {
    const config = {
      'Available': 'bg-emerald-50 text-emerald-700 border-emerald-200',
      'Allocated': 'bg-blue-50 text-blue-700 border-blue-200',
      'Maintenance': 'bg-amber-50 text-amber-700 border-amber-200',
      'Retired': 'bg-gray-100 text-gray-700 border-gray-200',
      'Lost': 'bg-red-50 text-red-700 border-red-200',
      'Pending Approval': 'bg-purple-50 text-purple-700 border-purple-200'
    };
    const style = config[status] || 'bg-gray-100 text-gray-700 border-gray-200';
    
    return (
      <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium border ${style}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-background">
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <h1 className="font-display font-bold text-[32px] md:text-[40px] text-content leading-tight">
              Asset Management
            </h1>
            <p className="text-secondary mt-1 text-[15px]">
              Register, search, allocate, and manage organizational assets from a centralized inventory.
            </p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="h-[44px] px-6 bg-primary text-white text-[15px] font-medium rounded-lg hover:bg-content transition-colors flex items-center justify-center gap-2 flex-shrink-0 shadow-sm"
          >
            <span className="text-[18px] leading-none">+</span> Register Asset
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Assets', value: '1,248', icon: Package },
            { label: 'Allocated', value: '892', icon: CheckCircle },
            { label: 'Maintenance', value: '34', icon: Wrench },
            { label: 'Available', value: '322', icon: Calendar },
          ].map((kpi, i) => (
            <div key={i} className="bg-white border border-border rounded-lg p-5 flex flex-col justify-between h-[104px] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-sm transition-shadow">
              <div className="flex justify-between items-start">
                <span className="text-secondary text-[13px] font-medium uppercase tracking-wide">
                  {kpi.label}
                </span>
                <kpi.icon size={18} className="text-secondary opacity-50" />
              </div>
              <div className="text-content text-[28px] font-bold leading-none font-mono tracking-tight mt-2">
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filters Section */}
        <div className="bg-white border border-border rounded-lg p-4 mb-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
              <input 
                type="text" 
                placeholder="Search by asset tag, serial number, asset name, QR code, or barcode..." 
                className="w-full h-[44px] pl-10 pr-4 bg-background border border-border rounded-lg text-[14px] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-shadow"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="h-[44px] px-4 bg-white border border-border text-content text-[14px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors flex items-center gap-2">
                <Download size={16} /> Export CSV
              </button>
              <button className="h-[44px] px-4 bg-white border border-border text-content text-[14px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors flex items-center gap-2">
                <Upload size={16} /> Import Assets
              </button>
              <button className="h-[44px] px-4 bg-white border border-border text-content text-[14px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors flex items-center gap-2">
                <QrCode size={16} /> QR Scanner
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <Filter size={18} className="text-secondary mr-1" />
            {['Category', 'Status', 'Department', 'Location', 'Asset Type', 'Assigned To', 'Vendor', 'Purchase Year'].map((filter, i) => (
              <button key={i} className="h-[36px] px-3 bg-white border border-border text-content text-[13px] font-medium rounded-full hover:bg-sidebar-hover transition-colors flex items-center gap-1.5">
                {filter} <ChevronDown size={14} className="text-secondary" />
              </button>
            ))}
            <div className="h-[24px] w-[1px] bg-border mx-1"></div>
            <button className="text-[13px] font-medium text-secondary hover:text-content flex items-center gap-1 transition-colors">
              <RotateCcw size={14} /> Reset Filters
            </button>
          </div>
        </div>

        {/* Asset Table Desktop */}
        <div className="hidden lg:block bg-white border border-border rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden mb-8">
          <div className="overflow-x-auto min-h-[400px]">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-sidebar-active text-[12px] uppercase tracking-wider text-secondary border-b border-border">
                  <th className="px-5 py-4 font-semibold w-[48px]">
                    <input type="checkbox" className="rounded border-border focus:ring-accent accent-accent" />
                  </th>
                  <th className="px-5 py-4 font-semibold">Asset Tag</th>
                  <th className="px-5 py-4 font-semibold">Asset Name</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Department</th>
                  <th className="px-5 py-4 font-semibold">Assigned To</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Location</th>
                  <th className="px-5 py-4 font-semibold text-right w-[64px]">Actions</th>
                </tr>
              </thead>
              <tbody className="text-[14px] text-content">
                {assets.map((row, i) => (
                  <tr key={i} className="border-b border-border hover:bg-sidebar-hover transition-colors h-[48px]">
                    <td className="px-5 py-3">
                      <input type="checkbox" className="rounded border-border focus:ring-accent accent-accent" />
                    </td>
                    <td className="px-5 py-3 font-mono font-medium text-primary">{row.tag}</td>
                    <td className="px-5 py-3 font-medium">{row.name}</td>
                    <td className="px-5 py-3 text-secondary">{row.category}</td>
                    <td className="px-5 py-3 text-secondary">{row.dept}</td>
                    <td className="px-5 py-3">{row.assigned}</td>
                    <td className="px-5 py-3">
                      <StatusChip status={row.status} />
                    </td>
                    <td className="px-5 py-3 text-secondary">{row.location}</td>
                    <td className="px-5 py-3 text-right relative group">
                      <button className="text-secondary hover:text-content p-1 rounded transition-colors">
                        <MoreVertical size={18} />
                      </button>
                      
                      {/* Hover Action Menu (Hidden by default, shown on group hover for mockup purposes) */}
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 bg-white border border-border shadow-lg rounded-lg py-1 w-[160px] hidden group-hover:block z-10 text-left">
                        <button className="w-full px-4 py-1.5 text-[13px] text-content hover:bg-sidebar-hover flex items-center gap-2"><Eye size={14}/> View</button>
                        <button className="w-full px-4 py-1.5 text-[13px] text-content hover:bg-sidebar-hover flex items-center gap-2"><Edit2 size={14}/> Edit</button>
                        <button className="w-full px-4 py-1.5 text-[13px] text-content hover:bg-sidebar-hover flex items-center gap-2"><UserPlus size={14}/> Allocate</button>
                        <button className="w-full px-4 py-1.5 text-[13px] text-content hover:bg-sidebar-hover flex items-center gap-2"><ArrowRightLeft size={14}/> Transfer</button>
                        <button className="w-full px-4 py-1.5 text-[13px] text-content hover:bg-sidebar-hover flex items-center gap-2"><QrCode size={14}/> Generate QR</button>
                        <button className="w-full px-4 py-1.5 text-[13px] text-content hover:bg-sidebar-hover flex items-center gap-2"><Wrench size={14}/> Maintenance</button>
                        <div className="h-[1px] bg-border my-1"></div>
                        <button className="w-full px-4 py-1.5 text-[13px] text-danger hover:bg-danger-bg flex items-center gap-2"><Archive size={14}/> Archive</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="px-6 py-4 border-t border-border flex items-center justify-between text-[13px] text-secondary bg-sidebar-active">
            <span>Showing 1 to 5 of 1,248 entries</span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 bg-white border border-border rounded hover:bg-sidebar-hover">Previous</button>
              <button className="px-3 py-1 bg-primary text-white rounded">1</button>
              <button className="px-3 py-1 bg-white border border-border rounded hover:bg-sidebar-hover">2</button>
              <button className="px-3 py-1 bg-white border border-border rounded hover:bg-sidebar-hover">3</button>
              <span>...</span>
              <button className="px-3 py-1 bg-white border border-border rounded hover:bg-sidebar-hover">Next</button>
            </div>
          </div>
        </div>

        {/* Mobile Asset Cards (Visible only on small screens) */}
        <div className="lg:hidden flex flex-col gap-4 mb-8">
          {assets.map((asset, i) => (
            <div key={i} className="bg-white border border-border rounded-lg p-4 shadow-sm flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-mono text-[12px] font-bold text-primary mb-1">{asset.tag}</div>
                  <div className="font-medium text-[15px] text-content">{asset.name}</div>
                </div>
                <StatusChip status={asset.status} />
              </div>
              <div className="grid grid-cols-2 gap-2 text-[13px]">
                <div><span className="text-secondary block text-[11px] uppercase tracking-wide">Category</span>{asset.category}</div>
                <div><span className="text-secondary block text-[11px] uppercase tracking-wide">Dept</span>{asset.dept}</div>
                <div><span className="text-secondary block text-[11px] uppercase tracking-wide">Assigned To</span>{asset.assigned}</div>
                <div><span className="text-secondary block text-[11px] uppercase tracking-wide">Location</span>{asset.location}</div>
              </div>
              <div className="flex border-t border-border pt-3 mt-1 justify-between">
                <button className="text-[13px] font-medium text-accent hover:underline">View Details</button>
                <button className="text-secondary p-1"><MoreVertical size={16} /></button>
              </div>
            </div>
          ))}
        </div>

        {/* Asset Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-border rounded-lg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col">
            <h3 className="font-display font-semibold text-[18px] text-content mb-6">Asset Category Distribution</h3>
            <div className="flex-1 min-h-[240px]">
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

          <div className="bg-white border border-border rounded-lg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col">
            <h3 className="font-display font-semibold text-[18px] text-content mb-6">Asset Allocation Trend</h3>
            <div className="flex-1 min-h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                  <Tooltip />
                  <Line type="monotone" dataKey="allocated" stroke="#008CC7" strokeWidth={3} dot={{r: 4, fill: '#008CC7', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Register Asset Modal */}
        <RegisterAssetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      </div>
    </div>
  );
};

export default AssetDirectory;
