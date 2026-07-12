import React, { useState } from 'react';
import { Search, Calendar as CalendarIcon, Clock, Users, Building, MapPin, AlertTriangle, FileText, CheckCircle, ChevronDown, Check, X, Download } from 'lucide-react';

// Internal Sub-components to maintain clean separation

const ConflictAlert = () => (
  <div className="bg-danger-bg border border-danger rounded-lg p-4 mb-6">
    <div className="flex items-center gap-3 mb-3">
      <AlertTriangle size={20} className="text-danger flex-shrink-0" />
      <span className="text-danger font-semibold text-[15px]">
        Requested time conflicts with an existing booking.
      </span>
    </div>
    <div className="pl-8 flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row gap-6">
        <div>
          <span className="block text-[11px] font-semibold text-danger uppercase tracking-wider mb-1">Requested Slot</span>
          <span className="text-[14px] text-danger">09:30 – 10:30</span>
        </div>
        <div>
          <span className="block text-[11px] font-semibold text-danger uppercase tracking-wider mb-1">Conflicting Booking</span>
          <span className="text-[14px] text-danger">Procurement Team (09:00 – 10:00)</span>
        </div>
      </div>
      <div className="flex gap-3 mt-2">
        <button className="px-4 py-1.5 bg-white border border-danger text-danger text-[13px] font-medium rounded hover:bg-danger-bg transition-colors">
          Choose Another Time
        </button>
        <button className="px-4 py-1.5 bg-transparent text-danger text-[13px] font-medium hover:underline">
          View Available Slots
        </button>
      </div>
    </div>
  </div>
);

const VerticalScheduler = () => {
  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", 
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", 
    "15:00", "15:30", "16:00", "16:30", "17:00"
  ];

  return (
    <div className="bg-white border border-border rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col h-[600px]">
      <div className="p-4 border-b border-border bg-sidebar-active flex justify-between items-center flex-shrink-0">
        <div>
          <h3 className="font-semibold text-[16px] text-content">Conference Room A</h3>
          <p className="text-[12px] text-secondary">Capacity: 12 • 4th Floor</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-white border border-border rounded shadow-sm hover:bg-background"><CalendarIcon size={16}/></button>
          <div className="flex items-center px-3 border border-border rounded bg-white shadow-sm text-[13px] font-medium">
            Today
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto relative p-4 bg-background">
        <div className="relative">
          {timeSlots.map((time, idx) => (
            <div key={idx} className="flex relative h-[60px]">
              <div className="w-[60px] flex-shrink-0 text-right pr-4 relative -top-3">
                <span className="font-mono text-[12px] text-secondary">{time}</span>
              </div>
              <div className="flex-1 border-t border-border/50 relative hover:bg-blue-50/30 transition-colors cursor-pointer">
                {/* Grid Lines */}
              </div>
            </div>
          ))}

          {/* Simulated Booking Blocks */}
          <div className="absolute left-[60px] right-4 top-[0px] h-[120px] bg-blue-50 border-l-4 border-blue-500 rounded-r shadow-sm p-3 overflow-hidden">
            <h4 className="font-semibold text-[13px] text-blue-900 mb-1">Procurement Team Sync</h4>
            <div className="flex items-center gap-2 text-[11px] text-blue-700">
              <Clock size={12}/> 09:00 – 10:00
            </div>
          </div>
          
          <div className="absolute left-[60px] right-4 top-[240px] h-[180px] bg-amber-50 border-l-4 border-amber-500 rounded-r shadow-sm p-3 overflow-hidden">
            <h4 className="font-semibold text-[13px] text-amber-900 mb-1">Scheduled Maintenance</h4>
            <div className="flex items-center gap-2 text-[11px] text-amber-700">
              <Clock size={12}/> 11:00 – 12:30
            </div>
          </div>

          <div className="absolute left-[60px] right-4 top-[480px] h-[120px] bg-blue-50 border-l-4 border-blue-500 rounded-r shadow-sm p-3 overflow-hidden">
            <h4 className="font-semibold text-[13px] text-blue-900 mb-1">Q3 Planning Session</h4>
            <div className="flex items-center gap-2 text-[11px] text-blue-700">
              <Clock size={12}/> 13:00 – 14:00
            </div>
          </div>
          
          {/* Current Time Indicator */}
          <div className="absolute left-[50px] right-0 top-[300px] border-t-2 border-red-500 z-10 flex items-center">
            <div className="w-2 h-2 rounded-full bg-red-500 absolute -left-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BookingForm = ({ hasConflict, setHasConflict }) => {
  return (
    <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <h2 className="font-semibold text-[18px] text-content mb-6">New Booking</h2>
      
      {hasConflict && <ConflictAlert />}

      <div className="flex flex-col gap-5">
        <div>
          <label className="text-[13px] font-semibold text-content mb-1.5 block">Booking Title</label>
          <input type="text" className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full" placeholder="e.g. Q3 Planning Session" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[13px] font-semibold text-content mb-1.5 block">Resource</label>
            <div className="relative">
              <select className="h-[48px] px-3 pr-10 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full appearance-none">
                <option>Conference Room A</option>
                <option>Projector P-01</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"/>
            </div>
          </div>
          <div>
            <label className="text-[13px] font-semibold text-content mb-1.5 block">Requested By</label>
            <input type="text" readOnly value="Priya Shah" className="h-[48px] px-3 bg-sidebar-active border border-border rounded-lg text-[14px] text-secondary w-full cursor-not-allowed" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-[13px] font-semibold text-content mb-1.5 block">Date</label>
            <input type="date" className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full" />
          </div>
          <div>
            <label className="text-[13px] font-semibold text-content mb-1.5 block">Start Time</label>
            <input type="time" defaultValue="09:30" onChange={() => setHasConflict(true)} className={`h-[48px] px-3 bg-white border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full ${hasConflict ? 'border-danger focus:border-danger focus:ring-danger' : 'border-border'}`} />
          </div>
          <div>
            <label className="text-[13px] font-semibold text-content mb-1.5 block">End Time</label>
            <input type="time" defaultValue="10:30" className={`h-[48px] px-3 bg-white border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent w-full ${hasConflict ? 'border-danger focus:border-danger focus:ring-danger' : 'border-border'}`} />
          </div>
        </div>

        <div>
          <label className="text-[13px] font-semibold text-content mb-1.5 block">Purpose</label>
          <textarea 
            className="w-full h-[80px] p-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
            placeholder="Detailed requirements or agenda..."
          ></textarea>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 border-y border-border py-5">
          <div className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-border w-4 h-4 accent-accent" />
            <label className="text-[14px] text-content">Recurring Booking</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-border w-4 h-4 accent-accent" />
            <label className="text-[14px] text-content">Needs IT Support</label>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-2">
          <button className="h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors">
            Cancel
          </button>
          <button className="h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors">
            Save Draft
          </button>
          <button className="h-[44px] px-6 bg-primary text-white text-[15px] font-medium rounded-lg hover:bg-content transition-colors">
            Book Slot
          </button>
        </div>
      </div>
    </div>
  );
}

const UpcomingBookingsTable = () => (
  <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] mt-6">
    <h2 className="font-semibold text-[18px] text-content mb-4">Upcoming Bookings</h2>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-sidebar-active text-[12px] uppercase tracking-wider text-secondary border-b border-border">
            <th className="px-4 py-3 font-semibold">Booking ID</th>
            <th className="px-4 py-3 font-semibold">Resource</th>
            <th className="px-4 py-3 font-semibold">Booked By</th>
            <th className="px-4 py-3 font-semibold">Date & Time</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-[13px] text-content">
          <tr className="border-b border-border hover:bg-sidebar-hover">
            <td className="px-4 py-3 font-mono text-secondary">RES-8841</td>
            <td className="px-4 py-3 font-medium">Conference Room A</td>
            <td className="px-4 py-3">Sarah Jenkins</td>
            <td className="px-4 py-3 text-secondary">Oct 24 • 13:00 - 14:00</td>
            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[11px] font-medium">Confirmed</span></td>
            <td className="px-4 py-3 text-right">
              <button className="text-[12px] font-medium text-accent hover:underline">Edit</button>
            </td>
          </tr>
          <tr className="border-b border-border hover:bg-sidebar-hover">
            <td className="px-4 py-3 font-mono text-secondary">RES-8832</td>
            <td className="px-4 py-3 font-medium">Projector P-01</td>
            <td className="px-4 py-3">David Chen</td>
            <td className="px-4 py-3 text-secondary">Oct 25 • 09:00 - 17:00</td>
            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-full text-[11px] font-medium">Pending Approval</span></td>
            <td className="px-4 py-3 text-right">
              <button className="text-[12px] font-medium text-accent hover:underline">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// Main Page Component
const ResourceBooking = () => {
  const [hasConflict, setHasConflict] = useState(false);

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-background">
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <h1 className="font-display font-bold text-[32px] md:text-[40px] text-content leading-tight">
              Resource Booking
            </h1>
            <p className="text-secondary mt-1 text-[15px]">
              Reserve meeting rooms, shared assets, equipment, and workspaces with real-time availability.
            </p>
          </div>
          
          <div className="flex gap-3">
            <button className="h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-sidebar-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              View My Bookings
            </button>
            <button className="h-[44px] px-6 bg-primary text-white text-[15px] font-medium rounded-lg hover:bg-content transition-colors flex items-center gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <span className="text-[18px] leading-none">+</span> Book Resource
            </button>
          </div>
        </div>

        {/* Resource Selection Card (Filters) */}
        <div className="bg-white border border-border rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div className="md:col-span-2 lg:col-span-2 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
              <input type="text" placeholder="Search meeting rooms, projectors..." className="w-full h-[40px] pl-10 pr-4 bg-background border border-border rounded-lg text-[13px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
            </div>
            <div className="relative">
              <select className="w-full h-[40px] px-3 pr-8 bg-background border border-border rounded-lg text-[13px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent appearance-none">
                <option>Meeting Room</option>
                <option>Vehicle</option>
                <option>Laptop</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"/>
            </div>
            <div className="relative">
              <select className="w-full h-[40px] px-3 pr-8 bg-background border border-border rounded-lg text-[13px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent appearance-none">
                <option>HQ Building</option>
                <option>Annex</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"/>
            </div>
            <div className="relative">
              <input type="date" className="w-full h-[40px] px-3 bg-background border border-border rounded-lg text-[13px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Left Column: Scheduler */}
          <div className="xl:col-span-7 flex flex-col gap-6">
            <VerticalScheduler />
          </div>

          {/* Right Column: Booking Form */}
          <div className="xl:col-span-5 flex flex-col gap-6">
            
            {/* Availability Summary panel */}
            <div className="bg-white border border-border rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="font-semibold text-[14px] text-content">Available Now</span>
              </div>
              <span className="text-[12px] text-secondary">Next booking at 13:00</span>
            </div>

            <BookingForm hasConflict={hasConflict} setHasConflict={setHasConflict} />
            
          </div>
        </div>

        {/* Bottom Table */}
        <UpcomingBookingsTable />

      </div>
    </div>
  );
};

export default ResourceBooking;
