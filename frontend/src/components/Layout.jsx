import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, Package, ArrowLeftRight, 
  CalendarDays, Wrench, ClipboardCheck, BarChart3, Bell, Menu
} from 'lucide-react';

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Organization Setup', path: '/setup', icon: Building2 },
    { name: 'Assets', path: '/assets', icon: Package },
    { name: 'Allocation & Transfer', path: '/allocations', icon: ArrowLeftRight },
    { name: 'Resource Booking', path: '/bookings', icon: CalendarDays },
    { name: 'Maintenance', path: '/maintenance', icon: Wrench },
    { name: 'Audit', path: '/audit', icon: ClipboardCheck },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Notifications', path: '/notifications', icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-content flex flex-col">
      {/* Top Navigation Bar */}
      <header className="h-[64px] bg-white border-b border-border flex items-center justify-between px-4 lg:px-8 z-20">
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden text-content"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
          <div className="font-display font-bold text-[20px] text-content">
            AssetFlow
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-[14px] font-medium text-content hover:text-primary">Contact Support</a>
          <a href="#" className="text-[14px] font-medium text-content hover:text-primary">System Status</a>
          <button className="h-[36px] px-4 bg-primary text-white text-[14px] font-medium rounded hover:bg-content transition-colors">
            Sign In
          </button>
        </div>
        
        {/* Mobile Sign In */}
        <div className="md:hidden">
          <button className="h-[36px] px-4 bg-primary text-white text-[14px] font-medium rounded">
            Sign In
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className={`
          absolute lg:static top-[64px] left-0 h-[calc(100vh-64px)] w-[240px] 
          bg-white border-r border-border z-10 flex flex-col py-4
          transition-transform duration-200 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = item.name === 'Dashboard' && window.location.pathname === '/';
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`
                    flex items-center gap-4 h-[48px] pr-4 pl-5
                    text-[15px] transition-colors
                    ${isActive 
                      ? 'bg-sidebar-active text-primary font-bold border-l-[4px] border-primary pl-[16px]' 
                      : 'text-secondary hover:bg-sidebar-hover font-medium border-l-[4px] border-transparent'}
                  `}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon size={20} className={isActive ? 'text-primary' : 'text-secondary'} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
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

export default Layout;
