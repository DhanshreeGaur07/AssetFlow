import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, Building, Users, Package, Network, 
  Calendar, Wrench, ClipboardList, BarChart, Settings, 
  Bell, Activity, Database, LifeBuoy, LogOut, Search, Menu
} from 'lucide-react';

const AdminLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Organization Management', path: '/admin/organization', icon: Building },
    { name: 'Users & Roles', path: '/admin/users', icon: Users },
    { name: 'Assets', path: '/admin/assets', icon: Package },
    { name: 'Departments', path: '/admin/departments', icon: Network },
    { name: 'Bookings', path: '/admin/bookings', icon: Calendar },
    { name: 'Maintenance', path: '/admin/maintenance', icon: Wrench },
    { name: 'Audit Logs', path: '/admin/audit', icon: ClipboardList },
    { name: 'Reports', path: '/admin/reports', icon: BarChart },
    { name: 'System Settings', path: '/admin/settings', icon: Settings },
    { name: 'Notifications', path: '/admin/notifications', icon: Bell },
    { name: 'Activity Monitor', path: '/admin/activity', icon: Activity },
    { name: 'Backup & Restore', path: '/admin/backup', icon: Database },
    { name: 'Support', path: '/admin/support', icon: LifeBuoy },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-content flex flex-col">
      {/* Top Navigation Bar */}
      <header className="h-[64px] bg-white border-b border-border flex items-center justify-between px-4 lg:px-6 z-20 sticky top-0">
        
        {/* Left */}
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden text-content"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
          <div className="flex flex-col">
            <span className="font-display font-bold text-[20px] leading-tight">AssetFlow</span>
            <span className="text-[11px] font-semibold tracking-wider text-accent uppercase">Administrator</span>
          </div>
        </div>
        
        {/* Center: Search */}
        <div className="hidden md:flex flex-1 max-w-[600px] mx-8">
          <div className="relative w-full">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
            <input 
              type="text" 
              placeholder="Search assets, users, departments, bookings..." 
              className="w-full h-[40px] pl-10 pr-4 bg-background border border-border rounded-lg text-[14px] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-shadow"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <button className="relative text-secondary hover:text-content transition-colors">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-[8px] h-[8px] bg-danger rounded-full"></span>
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full border border-green-200">
            <span className="w-[8px] h-[8px] bg-green-500 rounded-full"></span>
            <span className="text-[12px] font-medium">System Healthy</span>
          </div>
          <div className="w-[32px] h-[32px] rounded-full bg-primary text-white flex items-center justify-center text-[13px] font-bold cursor-pointer hover:bg-content transition-colors">
            A
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar */}
        <aside className={`
          absolute lg:static top-0 left-0 h-[calc(100vh-64px)] w-[240px] 
          bg-white border-r border-border z-10 flex flex-col py-4 overflow-y-auto
          transition-transform duration-200 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = item.name === 'Dashboard' && window.location.pathname === '/admin';
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`
                    flex items-center gap-3 h-[40px] pr-4 pl-5
                    text-[14px] transition-colors
                    ${isActive 
                      ? 'bg-sidebar-active text-primary font-bold border-l-[4px] border-primary pl-[16px]' 
                      : 'text-secondary hover:bg-sidebar-hover font-medium border-l-[4px] border-transparent'}
                  `}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon size={18} className={isActive ? 'text-primary' : 'text-secondary'} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-auto px-4 pt-6">
            <button className="flex items-center gap-3 w-full h-[40px] px-3 text-[14px] font-medium text-danger hover:bg-danger-bg rounded transition-colors">
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-0 lg:hidden top-[64px]"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
