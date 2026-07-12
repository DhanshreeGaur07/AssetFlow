import React from 'react';
import { 
  Search, AlertTriangle, QrCode, CheckCircle, Clock, 
  ArrowRight, UploadCloud, UserPlus, ArrowRightLeft, 
  RotateCcw, Wrench, Download, Printer, User, Building, MapPin
} from 'lucide-react';

const AssetAllocation = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-background">
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <h1 className="font-display font-bold text-[32px] md:text-[40px] text-content leading-tight">
              Asset Allocation & Transfer
            </h1>
            <p className="text-secondary mt-1 text-[15px]">
              Allocate organizational assets, initiate transfers, and maintain complete ownership history.
            </p>
          </div>
          
          <div className="flex gap-3">
            <button className="h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              View Asset Inventory
            </button>
            <button className="h-[44px] px-6 bg-primary text-white text-[15px] font-medium rounded-lg hover:bg-content transition-colors flex items-center gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <span className="text-[18px] leading-none">+</span> New Allocation
            </button>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Left Column: Allocation Request */}
          <div className="xl:col-span-8 flex flex-col gap-6">
            
            {/* Allocation Request Card */}
            <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h2 className="font-semibold text-[18px] text-content mb-4">Asset Selection</h2>
              
              <div className="relative mb-6">
                <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
                <input 
                  type="text" 
                  value="AF-0114"
                  readOnly
                  placeholder="Search asset by tag, QR code, barcode, or asset name..." 
                  className="w-full h-[48px] pl-10 pr-4 bg-background border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-shadow"
                />
              </div>

              {/* Alert Banner */}
              <div className="bg-danger-bg border border-danger rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3 mb-1">
                  <AlertTriangle size={20} className="text-danger flex-shrink-0" />
                  <span className="text-danger font-semibold text-[15px]">
                    Already Allocated to Priya Shah (Engineering)
                  </span>
                </div>
                <div className="pl-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-danger text-[14px]">
                    Direct re-allocation is restricted. Please submit a transfer request for administrator approval.
                  </span>
                  <button className="px-4 py-1.5 bg-white border border-danger text-danger text-[13px] font-medium rounded hover:bg-danger-bg transition-colors whitespace-nowrap">
                    View Current Allocation
                  </button>
                </div>
              </div>

              {/* Asset Details Summary */}
              <div className="border border-border rounded-lg p-4 bg-background mb-8 flex flex-col md:flex-row gap-6 justify-between items-start">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 flex-1">
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Asset Tag</span><span className="text-[14px] font-mono font-medium text-primary">AF-0114</span></div>
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Category</span><span className="text-[14px] text-content">Electronics</span></div>
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Department</span><span className="text-[14px] text-content">Engineering</span></div>
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Status</span><span className="inline-flex px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-blue-50 text-blue-700 border border-blue-200">Allocated</span></div>
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Serial Number</span><span className="text-[14px] font-mono text-content">C02DG543MD6R</span></div>
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Location</span><span className="text-[14px] text-content">Bengaluru HQ</span></div>
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Condition</span><span className="text-[14px] text-content">Good</span></div>
                  <div><span className="block text-[11px] font-semibold text-secondary uppercase tracking-wider mb-1">Warranty</span><span className="text-[14px] text-emerald-600 font-medium">Active</span></div>
                </div>
                <div className="w-[80px] h-[80px] bg-white border border-border rounded p-1 flex-shrink-0 flex items-center justify-center">
                  <QrCode size={64} className="text-secondary opacity-50" />
                </div>
              </div>

              {/* Transfer Form */}
              <div className="border-t border-border pt-6">
                <h3 className="font-semibold text-[18px] text-content mb-6">Transfer Request</h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6 mb-8">
                  {/* Left Col (Read Only) */}
                  <div className="flex flex-col gap-5 p-4 bg-sidebar-active rounded-lg border border-border">
                    <div>
                      <label className="text-[13px] font-semibold text-secondary mb-1.5 block">Current Employee</label>
                      <div className="h-[48px] px-3 bg-background border border-border text-secondary flex items-center rounded-lg text-[14px]">Priya Shah</div>
                    </div>
                    <div>
                      <label className="text-[13px] font-semibold text-secondary mb-1.5 block">Current Department</label>
                      <div className="h-[48px] px-3 bg-background border border-border text-secondary flex items-center rounded-lg text-[14px]">Engineering</div>
                    </div>
                    <div>
                      <label className="text-[13px] font-semibold text-secondary mb-1.5 block">Current Manager</label>
                      <div className="h-[48px] px-3 bg-background border border-border text-secondary flex items-center rounded-lg text-[14px]">Arjun Nair</div>
                    </div>
                  </div>

                  {/* Right Col (Editable) */}
                  <div className="flex flex-col gap-5">
                    <div>
                      <label className="text-[13px] font-semibold text-content mb-1.5 block">Transfer To (Employee)</label>
                      <select className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full appearance-none">
                        <option>Select Employee...</option>
                        <option>David Chen</option>
                        <option>Sarah Jenkins</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[13px] font-semibold text-content mb-1.5 block">Target Department</label>
                      <select className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full appearance-none">
                        <option>Select Department...</option>
                        <option>Design</option>
                        <option>Marketing</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[13px] font-semibold text-content mb-1.5 block">Effective Date</label>
                        <input type="date" className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full" />
                      </div>
                      <div>
                        <label className="text-[13px] font-semibold text-content mb-1.5 block">Priority</label>
                        <select className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full appearance-none">
                          <option>Normal</option>
                          <option>High</option>
                          <option>Urgent</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-[13px] font-semibold text-content mb-1.5 block flex justify-between">
                    <span>Reason for Transfer</span>
                    <span className="text-secondary font-normal">0/500</span>
                  </label>
                  <textarea 
                    className="w-full h-[100px] p-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
                    placeholder="Provide detailed justification for this transfer request..."
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-border w-4 h-4 accent-accent" />
                    <label className="text-[14px] text-content">Temporary Allocation</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-border w-4 h-4 accent-accent" defaultChecked />
                    <label className="text-[14px] text-content">Transfer with Accessories</label>
                  </div>
                </div>

                {/* File Upload */}
                <div className="border border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center bg-background mb-8 hover:bg-sidebar-hover cursor-pointer transition-colors">
                  <UploadCloud size={24} className="text-secondary mb-2" />
                  <p className="text-[14px] font-medium text-content">Upload Approval Documents (Optional)</p>
                  <p className="text-[12px] text-secondary">PDF, JPG, PNG up to 5MB</p>
                </div>

                {/* Approval Workflow Timeline */}
                <div className="mb-8 p-6 bg-sidebar-active rounded-lg border border-border">
                  <h4 className="text-[14px] font-semibold text-content mb-6">Approval Workflow</h4>
                  <div className="flex flex-col sm:flex-row items-center justify-between relative">
                    {/* Background Line */}
                    <div className="hidden sm:block absolute top-[14px] left-8 right-8 h-[2px] bg-border z-0"></div>
                    
                    {[
                      { step: 'Requester', status: 'current' },
                      { step: 'Department Manager', status: 'pending' },
                      { step: 'Asset Administrator', status: 'pending' },
                      { step: 'Completed', status: 'pending' }
                    ].map((node, i) => (
                      <div key={i} className="flex flex-col items-center z-10 relative bg-sidebar-active px-2 mb-4 sm:mb-0">
                        <div className={`w-[30px] h-[30px] rounded-full flex items-center justify-center border-2 mb-2 ${
                          node.status === 'current' ? 'border-accent bg-white text-accent' : 
                          node.status === 'completed' ? 'border-emerald-500 bg-emerald-500 text-white' : 
                          'border-border bg-white text-border'
                        }`}>
                          {node.status === 'completed' ? <CheckCircle size={16} /> : <span className="text-[12px] font-bold">{i+1}</span>}
                        </div>
                        <span className={`text-[12px] font-medium ${node.status === 'current' ? 'text-content font-bold' : 'text-secondary'}`}>
                          {node.step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 border-t border-border">
                  <button className="h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors">
                    Cancel
                  </button>
                  <button className="h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors">
                    Save Draft
                  </button>
                  <button className="h-[44px] px-6 bg-primary text-white text-[15px] font-medium rounded-lg hover:bg-content transition-colors">
                    Submit Transfer Request
                  </button>
                </div>

              </div>
            </div>

            {/* Recent Transfer Requests Table */}
            <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h2 className="font-semibold text-[18px] text-content mb-4">Recent Transfer Requests</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-sidebar-active text-[12px] uppercase tracking-wider text-secondary border-b border-border">
                      <th className="px-4 py-3 font-semibold">Request ID</th>
                      <th className="px-4 py-3 font-semibold">Asset</th>
                      <th className="px-4 py-3 font-semibold">From</th>
                      <th className="px-4 py-3 font-semibold">To</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="text-[13px] text-content">
                    <tr className="border-b border-border hover:bg-sidebar-hover">
                      <td className="px-4 py-3 font-mono">TRQ-1042</td>
                      <td className="px-4 py-3">MacBook Pro (AF-0317)</td>
                      <td className="px-4 py-3">Rahul Kumar</td>
                      <td className="px-4 py-3">Sarah Jenkins</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-[11px] font-medium">Pending</span></td>
                      <td className="px-4 py-3 text-right text-secondary">Oct 24, 2026</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-sidebar-hover">
                      <td className="px-4 py-3 font-mono">TRQ-1038</td>
                      <td className="px-4 py-3">Office Chair (AF-0201)</td>
                      <td className="px-4 py-3">Warehouse</td>
                      <td className="px-4 py-3">David Chen</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[11px] font-medium">Completed</span></td>
                      <td className="px-4 py-3 text-right text-secondary">Oct 21, 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* Right Column: History & Context */}
          <div className="xl:col-span-4 flex flex-col gap-6">
            
            {/* Current Allocation Summary */}
            <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h3 className="font-semibold text-[16px] text-content mb-4 border-b border-border pb-2">Current Allocation</h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-[40px] h-[40px] rounded-full bg-sidebar-active flex items-center justify-center text-[14px] font-bold text-primary">PS</div>
                  <div>
                    <div className="text-[14px] font-semibold text-content">Priya Shah</div>
                    <div className="text-[12px] text-secondary">Engineering Dept</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-y-3">
                  <div><span className="block text-[11px] text-secondary uppercase tracking-wider">Allocated Since</span><span className="text-[13px] font-medium text-content">Mar 12, 2026</span></div>
                  <div><span className="block text-[11px] text-secondary uppercase tracking-wider">Expected Return</span><span className="text-[13px] font-medium text-content">Indefinite</span></div>
                  <div><span className="block text-[11px] text-secondary uppercase tracking-wider">Location</span><span className="text-[13px] font-medium text-content flex items-center gap-1"><MapPin size={12}/> Bengaluru HQ</span></div>
                  <div><span className="block text-[11px] text-secondary uppercase tracking-wider">Manager</span><span className="text-[13px] font-medium text-content">Arjun Nair</span></div>
                </div>
              </div>
            </div>

            {/* Allocation History Timeline */}
            <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="mb-6">
                <h3 className="font-semibold text-[16px] text-content">Allocation History</h3>
                <p className="text-[12px] text-secondary">Complete lifecycle of this asset.</p>
              </div>
              
              <div className="flex flex-col relative pl-2">
                <div className="absolute top-2 bottom-2 left-[19px] w-[2px] bg-border z-0"></div>
                
                {[
                  { date: 'Mar 12, 2026', action: 'Allocated to Priya Shah', sub: 'Engineering Dept', meta: 'Assigned by Admin', icon: UserPlus },
                  { date: 'Jan 04, 2026', action: 'Returned by Arjun Nair', sub: 'Condition: Good', meta: 'Maintenance completed', icon: RotateCcw },
                  { date: 'Dec 18, 2025', action: 'Transferred from Finance', sub: 'To HR Department', meta: 'Approved by Asset Manager', icon: ArrowRightLeft },
                  { date: 'Nov 02, 2025', action: 'Asset Registered', sub: 'New Purchase', meta: 'Added by System Admin', icon: CheckCircle },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 mb-6 relative z-10">
                    <div className="w-[32px] h-[32px] rounded-full bg-sidebar-active border border-border flex items-center justify-center flex-shrink-0 text-secondary">
                      <item.icon size={16} />
                    </div>
                    <div className="flex flex-col pt-1">
                      <span className="text-[11px] font-bold text-secondary uppercase tracking-wider mb-0.5">{item.date}</span>
                      <span className="text-[14px] font-semibold text-content">{item.action}</span>
                      <span className="text-[13px] text-secondary mt-0.5">{item.sub}</span>
                      <span className="text-[12px] text-secondary italic mt-1">{item.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Actions */}
            <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h3 className="font-semibold text-[16px] text-content mb-4 border-b border-border pb-2">Related Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center justify-center gap-2 p-3 border border-border rounded-lg hover:bg-sidebar-hover transition-colors">
                  <UserPlus size={18} className="text-secondary" />
                  <span className="text-[12px] font-medium text-content">Allocate</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-3 border border-border rounded-lg hover:bg-sidebar-hover transition-colors bg-sidebar-active shadow-inner">
                  <ArrowRightLeft size={18} className="text-secondary" />
                  <span className="text-[12px] font-medium text-content">Transfer</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-3 border border-border rounded-lg hover:bg-sidebar-hover transition-colors">
                  <RotateCcw size={18} className="text-secondary" />
                  <span className="text-[12px] font-medium text-content">Return</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-3 border border-border rounded-lg hover:bg-sidebar-hover transition-colors">
                  <Wrench size={18} className="text-secondary" />
                  <span className="text-[12px] font-medium text-content">Maintain</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-3 border border-border rounded-lg hover:bg-sidebar-hover transition-colors">
                  <QrCode size={18} className="text-secondary" />
                  <span className="text-[12px] font-medium text-content">QR Label</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-3 border border-border rounded-lg hover:bg-sidebar-hover transition-colors">
                  <Printer size={18} className="text-secondary" />
                  <span className="text-[12px] font-medium text-content">Print Slip</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default AssetAllocation;
