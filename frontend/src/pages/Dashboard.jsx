import React from 'react';
import { AlertTriangle, Laptop, Calendar, Wrench } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      {/* Main Container */}
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Page Title */}
        <h1 className="font-display font-bold text-[32px] md:text-[40px] text-content mb-6">
          Today's Overview
        </h1>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Available', value: '128' },
            { label: 'Allocated', value: '76' },
            { label: 'Available', value: '4' }, // Wait, second Available might be a typo in prompt, keeping it to be literal
            { label: 'Active Bookings', value: '9' },
            { label: 'Pending Transfers', value: '3' },
            { label: 'Upcoming Returns', value: '12' },
          ].map((stat, i) => (
            <div 
              key={i} 
              className="bg-white border border-border rounded-lg h-[92px] p-5 flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.04)] transition-shadow"
            >
              <span className="text-secondary text-[13px] font-medium uppercase tracking-wide">
                {stat.label}
              </span>
              <span className="text-primary text-[32px] font-bold leading-none">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Warning Banner */}
        <div className="h-auto min-h-[56px] py-3 px-4 bg-danger-bg border border-danger rounded-lg flex items-center gap-3 mb-6">
          <AlertTriangle size={20} className="text-danger flex-shrink-0" />
          <span className="text-danger font-medium text-[14px] md:text-[15px]">
            3 assets overdue for return - flagged for follow-up
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <button className="h-[48px] px-6 bg-primary text-white text-[14px] font-medium rounded hover:bg-content transition-colors flex items-center justify-center gap-2">
            <span className="text-[18px] leading-none">+</span> register asset
          </button>
          <button className="h-[48px] w-[140px] bg-white border border-border text-content text-[13px] font-medium rounded hover:bg-btn-secondary-bg transition-colors flex flex-col items-center justify-center leading-tight">
            <span>Book</span>
            <span>resource</span>
          </button>
          <button className="h-[48px] w-[140px] bg-white border border-border text-content text-[13px] font-medium rounded hover:bg-btn-secondary-bg transition-colors flex flex-col items-center justify-center leading-tight">
            <span>Raise</span>
            <span>requests</span>
          </button>
        </div>

        {/* Recent Activity Section */}
        <div className="mb-8">
          <div className="border-b border-border pb-3 mb-4">
            <h2 className="font-sans font-bold text-[24px] text-content">
              Recent Activity
            </h2>
          </div>
          
          <div className="bg-white border border-border rounded shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
            
            {/* Row 1 */}
            <div className="h-[72px] px-4 md:px-6 flex items-center border-b border-border">
              <div className="w-[40px] h-[40px] rounded-lg bg-sidebar-active flex items-center justify-center flex-shrink-0 mr-4">
                <Laptop size={20} className="text-secondary" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-medium text-content line-clamp-1">
                  Laptop AF-0114 - allocated to Priya shah - IT dept
                </span>
                <span className="text-[12px] font-medium text-secondary mt-1">just now</span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="h-[72px] px-4 md:px-6 flex items-center border-b border-border">
              <div className="w-[40px] h-[40px] rounded-lg bg-sidebar-active flex items-center justify-center flex-shrink-0 mr-4">
                <Calendar size={20} className="text-secondary" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-medium text-content line-clamp-1">
                  Room B2 - booking confirmed - 2:00 to 3:00 PM
                </span>
                <span className="text-[12px] font-medium text-secondary mt-1">15 mins ago</span>
              </div>
            </div>

            {/* Row 3 */}
            <div className="h-[72px] px-4 md:px-6 flex items-center">
              <div className="w-[40px] h-[40px] rounded-lg bg-sidebar-active flex items-center justify-center flex-shrink-0 mr-4">
                <Wrench size={20} className="text-secondary" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-medium text-content line-clamp-1">
                  Projector AF-0062 - maintenance resolved
                </span>
                <span className="text-[12px] font-medium text-secondary mt-1">1 hour ago</span>
              </div>
            </div>
            
          </div>
        </div>

      </div>

      {/* Sticky Footer */}
      <footer className="h-[56px] bg-white border-t border-border mt-auto flex items-center justify-between px-4 lg:px-8 shrink-0">
        <div className="text-[13px] text-secondary">
          © 2024 AssetFlow Institutional Asset Management. All rights reserved.
        </div>
        <div className="hidden md:flex items-center gap-6 text-[13px] text-secondary">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Security Disclosure</a>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
