import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { FaHome, FaUsers, FaCog, FaClock, FaCalendarCheck, FaTasks, FaChartBar, FaClipboardList, FaSignOutAlt } from 'react-icons/fa';
import './DashboardLayout.css';

const AdminDashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));
  const userName = user?.name || 'Admin';

  const navSections = [
    {
      label: 'Overview',
      items: [
        { key: '', label: 'Dashboard', icon: <FaHome /> },
        { key: 'analytics', label: 'Analytics', icon: <FaChartBar /> },
      ]
    },
    {
      label: 'Management',
      items: [
        { key: 'employeeprofileviewer', label: 'Employees', icon: <FaUsers /> },
        { key: 'leavemanagement', label: 'Leave Requests', icon: <FaCalendarCheck /> },
        { key: 'taskoverview', label: 'Task Overview', icon: <FaTasks /> },
        { key: 'punchioncorrection', label: 'Punch Correction', icon: <FaClock /> },
        { key: 'attendancesummary', label: 'Attendance', icon: <FaClipboardList /> },
      ]
    },
    {
      label: 'System',
      items: [
        { key: 'adminsettings', label: 'Settings', icon: <FaCog /> },
      ]
    }
  ];

  const handleNavigate = (key) => {
    navigate(`/admin-dashboard/${key}`);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const isActive = (key) => {
    const currentPath = location.pathname.replace('/admin-dashboard/', '').replace('/admin-dashboard', '');
    return currentPath === key;
  };

  const getPageTitle = () => {
    const currentPath = location.pathname.replace('/admin-dashboard/', '').replace('/admin-dashboard', '');
    for (const section of navSections) {
      const item = section.items.find(i => i.key === currentPath);
      if (item) return item.label;
    }
    return 'Dashboard';
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar Overlay for Mobile */}
      <div 
        className={`sidebar-overlay ${menuOpen ? 'visible' : ''}`} 
        onClick={() => setMenuOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="sidebar-brand">
            <span className="sidebar-brand-name">ISAR EMS</span>
            <span className="sidebar-brand-role">Admin Panel</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navSections.map((section, idx) => (
            <React.Fragment key={idx}>
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map(item => (
                <button
                  key={item.key}
                  className={`sidebar-nav-item ${isActive(item.key) ? 'active' : ''}`}
                  onClick={() => handleNavigate(item.key)}
                >
                  <span className="sidebar-nav-icon">{item.icon}</span>
                  <span className="sidebar-nav-text">{item.label}</span>
                </button>
              ))}
            </React.Fragment>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-info">
            <div className="sidebar-avatar">{getInitials(userName)}</div>
            <div className="sidebar-user-details">
              <span className="sidebar-user-name">{userName}</span>
              <span className="sidebar-user-role">Administrator</span>
            </div>
          </div>
          <button className="sidebar-logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-header">
          <div className="top-header-left">
            <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
              ☰
            </button>
            <h1 className="page-title">{getPageTitle()}</h1>
          </div>
          <div className="top-header-right">
            <div className="header-badge">
              <span className="header-badge-dot"></span>
              Online
            </div>
          </div>
        </header>
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardLayout;
