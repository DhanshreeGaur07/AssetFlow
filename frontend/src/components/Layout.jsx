import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Monitor, ArrowLeftRight, Calendar, Tool, ClipboardCheck, BarChart3, Bell, Menu, X } from 'lucide-react';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Organization Setup', path: '/setup', icon: <Users size={20} /> },
    { name: 'Assets', path: '/assets', icon: <Monitor size={20} /> },
    { name: 'Allocation & Transfer', path: '/allocations', icon: <ArrowLeftRight size={20} /> },
    { name: 'Resource Booking', path: '/bookings', icon: <Calendar size={20} /> },
    { name: 'Maintenance', path: '/maintenance', icon: <Tool size={20} /> },
    { name: 'Audit', path: '/audit', icon: <ClipboardCheck size={20} /> },
    { name: 'Reports', path: '/reports', icon: <BarChart3 size={20} /> },
    { name: 'Notifications', path: '/notifications', icon: <Bell size={20} /> },
  ];

  return (
    <div className="app-container">
      {/* Mobile Header (Visible only on small screens) */}
      <div className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--interactive)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white' }}>AF</div>
          <h2 style={{ color: 'white', margin: 0, fontSize: '18px' }}>AssetFlow</h2>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--interactive)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white' }}>AF</div>
          <h2 style={{ color: 'white', margin: 0 }}>AssetFlow</h2>
        </div>
        <nav style={{ padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link 
                key={item.path} 
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`sidebar-link ${isActive ? 'sidebar-active' : ''}`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div style={{ marginTop: 'auto', padding: '2rem' }}>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => navigate('/login')}>Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar desktop-only">
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <span className="text-secondary">Welcome, User</span>
             <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Users size={18} />
             </div>
          </div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
