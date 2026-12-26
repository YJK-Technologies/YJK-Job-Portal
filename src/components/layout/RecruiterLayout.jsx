import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { DemoRoleSwitcher } from '../common/DemoRoleSwitcher.jsx';

export const RecruiterLayout = () => {
  const { user, logout } = useAuth();
  const { jobs, applications } = useJobs();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const recruiterId = user?.id || 'rec-1';
  const recruiterJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);
  const activeJobsCount = recruiterJobs.filter(j => j.status === 'Active').length;
  const applicantCount = applications.filter(a => a.recruiterId === recruiterId || recruiterJobs.some(j => j.id === a.jobId)).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { section: 'Recruitment Hub' },
    { to: '/recruiter/dashboard', icon: 'bi-grid-1x2-fill', label: 'Dashboard' },
    { to: '/recruiter/post-job', icon: 'bi-plus-circle-fill', label: 'Post a New Job' },
    { to: '/recruiter/manage-jobs', icon: 'bi-briefcase-fill', label: 'Manage Jobs', badge: activeJobsCount },
    { section: 'Candidate Pipeline' },
    { to: '/recruiter/applicants', icon: 'bi-people-fill', label: 'All Applicants', badge: applicantCount },
    { to: '/recruiter/shortlisted', icon: 'bi-star-fill', label: 'Shortlisted' },
    { to: '/recruiter/rejected', icon: 'bi-x-circle-fill', label: 'Rejected' },
    { section: 'Interviews' },
    { to: '/recruiter/schedule-interview', icon: 'bi-calendar-plus-fill', label: 'Schedule Interview' },
    { to: '/recruiter/interviews', icon: 'bi-calendar-week-fill', label: 'Interview Calendar' },
    { section: 'Employer Branding' },
    { to: '/recruiter/company-profile', icon: 'bi-building-fill', label: 'Company Profile' },
    { to: '/recruiter/edit-company-profile', icon: 'bi-pencil-square', label: 'Edit Profile' },
    { section: 'Account' },
    { to: '/recruiter/notifications', icon: 'bi-bell-fill', label: 'Notifications', badge: unreadCount },
    { to: '/recruiter/settings', icon: 'bi-gear-fill', label: 'Settings' }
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
              <span className="fs-6">Employer</span>
            </Link>
            <button
              className="btn btn-sm btn-light d-lg-none"
              onClick={() => setMobileSidebarOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          {/* Recruiter info in sidebar */}
          <div className="px-3 py-3 border-bottom bg-light">
            <div className="d-flex align-items-center gap-2">
              <div
                className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                style={{ width: '40px', height: '40px', backgroundColor: user?.avatarBg || 'var(--yjk-secondary)' }}
              >
                {user?.avatar || 'SK'}
              </div>
              <div className="overflow-hidden">
                <div className="fw-bold text-dark text-truncate small">{user?.fullName || 'Suresh Kumar'}</div>
                <div className="text-muted text-truncate" style={{ fontSize: '0.75rem' }}>{user?.companyName || 'TechNovus Solutions'}</div>
              </div>
            </div>
            <div className="mt-2">
              <span className="badge bg-teal-subtle text-teal border small">
                Verified Recruiter
              </span>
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
                  end={item.to === '/recruiter/dashboard'}
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span className="flex-grow-1">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="badge rounded-pill bg-primary text-white small" style={{ fontSize: '0.7rem' }}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Footer of Sidebar */}
          <div className="p-3 border-top mt-auto bg-light">
            <Link to="/recruiter/post-job" className="btn btn-yjk-secondary btn-sm w-100 mb-2">
              <i className="bi bi-plus-lg me-1"></i> Post a Job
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
                Recruiter & Talent Operations
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <Link to="/recruiter/post-job" className="btn btn-yjk-secondary btn-sm d-none d-md-flex">
                <i className="bi bi-plus-circle"></i>
                <span>Post Job</span>
              </Link>

              <Link
                to="/recruiter/notifications"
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

              <Link to="/recruiter/company-profile" className="d-flex align-items-center gap-2 text-decoration-none">
                <div
                  className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                  style={{ width: '34px', height: '34px', backgroundColor: user?.avatarBg || 'var(--yjk-secondary)', fontSize: '0.85rem' }}
                >
                  {user?.avatar || 'SK'}
                </div>
                <span className="fw-semibold text-dark small d-none d-md-inline">{user?.fullName || 'Suresh Kumar'}</span>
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
