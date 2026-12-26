import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { DemoRoleSwitcher } from '../common/DemoRoleSwitcher.jsx';

export const JobSeekerLayout = () => {
  const { user, logout } = useAuth();
  const { candidates, savedJobIds, applications } = useJobs();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];
  const appliedCount = applications.filter(a => a.candidateEmail === user?.email || a.candidateId === user?.id).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { section: 'Main' },
    { to: '/seeker/dashboard', icon: 'bi-grid-1x2-fill', label: 'Dashboard' },
    { to: '/seeker/profile', icon: 'bi-person-fill', label: 'My Profile' },
    { to: '/seeker/edit-profile', icon: 'bi-pencil-square', label: 'Edit Profile' },
    { to: '/seeker/resume', icon: 'bi-file-earmark-pdf-fill', label: 'Resume Management' },
    { section: 'Job Hunting' },
    { to: '/seeker/saved-jobs', icon: 'bi-bookmark-heart-fill', label: 'Saved Jobs', badge: savedJobIds.length },
    { to: '/seeker/applied-jobs', icon: 'bi-send-check-fill', label: 'Applied Jobs', badge: appliedCount },
    { to: '/seeker/tracking', icon: 'bi-kanban-fill', label: 'Application Tracking' },
    { to: '/seeker/recommended', icon: 'bi-stars', label: 'Recommended Jobs' },
    { to: '/seeker/alerts', icon: 'bi-bell-fill', label: 'Job Alerts' },
    { section: 'Qualifications' },
    { to: '/seeker/skills-education', icon: 'bi-mortarboard-fill', label: 'Skills & Education' },
    { to: '/seeker/employment-history', icon: 'bi-briefcase-fill', label: 'Employment History' },
    { section: 'Engagement' },
    { to: '/seeker/interviews', icon: 'bi-calendar-event-fill', label: 'Interview Schedule' },
    { to: '/seeker/notifications', icon: 'bi-envelope-paper-fill', label: 'Notifications', badge: unreadCount },
    { to: '/seeker/settings', icon: 'bi-gear-fill', label: 'Account Settings' }
  ];

  return (
    <div className="d-flex flex-column min-vh-100">
      <DemoRoleSwitcher />

      <div className="dashboard-wrapper">
        {/* Mobile Backdrop */}
        {mobileSidebarOpen && (
          <div
            className="dashboard-backdrop"
            onClick={() => setMobileSidebarOpen(false)}
          ></div>
        )}

        {/* Sidebar */}
        <aside className={`dashboard-sidebar ${mobileSidebarOpen ? 'show-mobile' : ''}`}>
          <div className="dashboard-sidebar-header">
            <Link to="/" className="yjk-brand text-decoration-none">
              <span className="yjk-brand-logo-icon">YJK</span>
              <span className="fs-6">Candidate</span>
            </Link>
            <button
              className="btn btn-sm btn-light d-lg-none"
              onClick={() => setMobileSidebarOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          {/* User mini profile card in sidebar */}
          <div className="px-3 py-3 border-bottom bg-light">
            <div className="d-flex align-items-center gap-2">
              <div
                className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                style={{ width: '40px', height: '40px', backgroundColor: user?.avatarBg || 'var(--yjk-primary)' }}
              >
                {user?.avatar || 'RS'}
              </div>
              <div className="overflow-hidden">
                <div className="fw-bold text-dark text-truncate small">{user?.fullName || 'Rahul Sharma'}</div>
                <div className="text-muted text-truncate" style={{ fontSize: '0.75rem' }}>{candidate?.professionalHeadline || 'Candidate'}</div>
              </div>
            </div>

            {/* Profile completion meter */}
            <div className="mt-2 pt-1">
              <div className="d-flex justify-content-between align-items-center small text-muted mb-1" style={{ fontSize: '0.7rem' }}>
                <span>Profile Strength</span>
                <span className="fw-bold text-teal">{candidate?.profileCompletion || 90}%</span>
              </div>
              <div className="progress" style={{ height: '4px' }}>
                <div
                  className="progress-bar bg-teal"
                  role="progressbar"
                  style={{ width: `${candidate?.profileCompletion || 90}%`, backgroundColor: 'var(--yjk-secondary)' }}
                ></div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="dashboard-nav">
            {navLinks.map((item, idx) => {
              if (item.section) {
                return (
                  <div key={idx} className="dashboard-nav-section-title">
                    {item.section}
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `dashboard-nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileSidebarOpen(false)}
                  end={item.to === '/seeker/dashboard'}
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span className="flex-grow-1">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="badge rounded-pill bg-teal text-white small" style={{ fontSize: '0.7rem' }}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Footer of Sidebar */}
          <div className="p-3 border-top mt-auto bg-light">
            <Link to="/jobs" className="btn btn-yjk-outline-primary btn-sm w-100 mb-2">
              <i className="bi bi-search me-1"></i> Browse All Jobs
            </Link>
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-1"
            >
              <i className="bi bi-box-arrow-right"></i> Sign Out
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <div className="dashboard-content-area">
          {/* Top Bar */}
          <header className="dashboard-topbar">
            <div className="d-flex align-items-center gap-2">
              <button
                className="btn btn-sm btn-light d-lg-none"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                <i className="bi bi-list fs-5"></i>
              </button>
              <div className="fw-semibold text-dark d-none d-sm-block">
                Job Seeker Portal
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <Link to="/jobs" className="btn btn-yjk-primary btn-sm d-none d-md-flex">
                <i className="bi bi-search"></i>
                <span>Find Jobs</span>
              </Link>

              <Link
                to="/seeker/notifications"
                className="btn btn-light btn-sm position-relative rounded-circle p-2 text-secondary"
                title="Notifications"
              >
                <i className="bi bi-bell-fill"></i>
                {unreadCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                    {unreadCount}
                  </span>
                )}
              </Link>

              <Link to="/seeker/profile" className="d-flex align-items-center gap-2 text-decoration-none">
                <div
                  className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                  style={{ width: '34px', height: '34px', backgroundColor: user?.avatarBg || 'var(--yjk-primary)', fontSize: '0.85rem' }}
                >
                  {user?.avatar || 'RS'}
                </div>
                <span className="fw-semibold text-dark small d-none d-md-inline">{user?.fullName || 'Rahul Sharma'}</span>
              </Link>
            </div>
          </header>

          {/* Main Dashboard Body */}
          <main className="dashboard-body">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
