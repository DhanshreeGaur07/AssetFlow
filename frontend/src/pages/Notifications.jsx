import React, { useState } from 'react';
import notificationsData from '../data/notifications.json';

const FilterChip = ({ label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors border ${
        isActive
          ? 'bg-blue-50 text-blue-700 border-blue-200'
          : 'bg-white text-secondary border-[#E0E3E5] hover:bg-slate-100'
      }`}
    >
      {label}
    </button>
  );
};

const StatusDot = ({ isDanger }) => (
  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${isDanger ? 'bg-danger' : 'bg-[#4F6EF7]'}`} />
);

const NotificationItem = ({ notification }) => {
  const { message, timestamp, isUnread, isDanger } = notification;

  return (
    <div
      className={`min-h-[56px] px-6 py-4 flex items-center justify-between border-b border-[#E0E3E5] last:border-b-0 cursor-pointer transition-colors group
      ${isDanger ? 'bg-[#FFF5F5] hover:bg-[#FEE2E2]' : isUnread ? 'bg-[#F8FAFF] hover:bg-blue-50/50' : 'bg-white hover:bg-slate-50'}`}
    >
      <div className="flex items-center gap-4">
        <StatusDot isDanger={isDanger} />
        <p className={`text-[15px] ${isUnread ? 'font-medium text-content' : 'font-regular text-content'}`}>
          {message}
        </p>
      </div>
      <span className="text-[13px] text-muted flex-shrink-0 ml-4 group-hover:text-secondary transition-colors">
        {timestamp}
      </span>
    </div>
  );
};

const Notifications = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Alerts', 'Approvals', 'Bookings'];

  const filteredNotifications = notificationsData.filter((notif) => {
    if (activeFilter === 'All') return true;
    return notif.type === activeFilter;
  });

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-[#F7F9FB] font-sans">
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display font-semibold text-[32px] text-content leading-tight mb-6">
            Notifications
          </h1>
          
          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <FilterChip
                key={filter}
                label={filter}
                isActive={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              />
            ))}
          </div>
        </div>

        {/* Notification Container */}
        <div className="bg-white border border-[#E0E3E5] rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          {filteredNotifications.length > 0 ? (
            <div className="flex flex-col">
              {filteredNotifications.map((notif) => (
                <NotificationItem key={notif.id} notification={notif} />
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-muted">
              No notifications found for this filter.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Notifications;
