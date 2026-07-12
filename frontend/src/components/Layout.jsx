import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Building2, Package, ArrowLeftRight,
  CalendarDays, Wrench, ClipboardCheck, BarChart3, Bell,
  Menu, X, Settings, LogOut, Search, ChevronRight
} from 'lucide-react';

const navGroups = [
  {
    label: 'Overview',
    items: [
      { name: 'Dashboard',          path: '/',             icon: LayoutDashboard },
      { name: 'Organization Setup', path: '/setup',         icon: Building2 },
    ]
  },
  {
    label: 'Asset Management',
    items: [
      { name: 'Assets',             path: '/assets',        icon: Package },
      { name: 'Allocation',         path: '/allocations',   icon: ArrowLeftRight },
      { name: 'Resource Booking',   path: '/bookings',      icon: CalendarDays },
      { name: 'Maintenance',        path: '/maintenance',   icon: Wrench },
    ]
  },
  {
    label: 'Intelligence',
    items: [
      { name: 'Audit Log',          path: '/audit',         icon: ClipboardCheck },
      { name: 'Reports',            path: '/reports',       icon: BarChart3 },
      { name: 'Notifications',      path: '/notifications', icon: Bell },
    ]
  },
];

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = (path) => {
    const flat = navGroups.flatMap(g => g.items);
    const match = flat.find(i =>
      i.path === path || (i.path !== '/' && path.startsWith(i.path))
    );
    return match?.name || 'AssetFlow';
  };

  const pageTitle = getPageTitle(location.pathname);

  return (
    <div className="app-shell">

      {/* ── Single Sidebar (handles desktop + mobile via CSS) ── */}
      <aside className={`af-sidebar ${sidebarOpen ? 'af-sidebar--open' : ''}`}>
        {/* Brand */}
        <div className="af-sidebar__brand">
          <div className="af-sidebar__logo">AF</div>
          <div>
            <div className="af-sidebar__name">AssetFlow</div>
            <div className="af-sidebar__tagline">Enterprise</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="af-sidebar__nav">
          {navGroups.map((group) => (
            <div key={group.label} className="af-sidebar__group">
              <span className="af-sidebar__group-label">{group.label}</span>
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `af-nav-link${isActive ? ' af-nav-link--active' : ''}`
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon size={16} className="af-nav-link__icon" />
                  <span className="af-nav-link__text">{item.name}</span>
                  {/* Active indicator chevron */}
                  <ChevronRight size={12} className="af-nav-link__chevron" />
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="af-sidebar__footer">
          <div className="af-sidebar__user">
            <div className="af-sidebar__avatar">AM</div>
            <div className="af-sidebar__user-info">
              <span className="af-sidebar__user-name">Admin User</span>
              <span className="af-sidebar__user-role">Asset Manager</span>
            </div>
            <LogOut size={14} className="af-sidebar__logout" />
          </div>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="af-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Main Area ── */}
      <div className="af-main">

        {/* Top Bar */}
        <header className="af-topbar">
          {/* Left: hamburger (mobile) + title */}
          <div className="af-topbar__left">
            <button
              className="af-topbar__hamburger"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle menu"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Mobile brand */}
            <div className="af-topbar__mobile-brand">
              <div className="af-sidebar__logo" style={{ width: 30, height: 30, fontSize: 12 }}>AF</div>
              <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 16, color: '#fff' }}>AssetFlow</span>
            </div>

            {/* Desktop page title */}
            <h1 className="af-topbar__title">{pageTitle}</h1>
          </div>

          {/* Right: actions */}
          <div className="af-topbar__right">
            <button className="af-topbar__icon-btn" title="Search">
              <Search size={16} />
            </button>
            <div style={{ position: 'relative' }}>
              <button className="af-topbar__icon-btn" title="Notifications">
                <Bell size={16} />
              </button>
              <span className="af-notif-dot">3</span>
            </div>
            <button className="af-topbar__icon-btn" title="Settings">
              <Settings size={16} />
            </button>
            <div className="af-topbar__avatar" title="Admin User">AM</div>
          </div>
        </header>

        {/* Page Content */}
        <main className="af-page" key={location.pathname}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
