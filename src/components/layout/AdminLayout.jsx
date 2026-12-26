import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { DemoRoleSwitcher } from '../common/DemoRoleSwitcher.jsx';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { jobs, companies } = useJobs();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const pendingApprovalsCount = jobs.filter(j => j.status === 'Pending Approval').length;
  const reportedJobsCount = jobs.filter(j => j.isReported).length;
  const pendingCompaniesCount = companies.filter(c => c.verificationStatus === 'Pending Verification').length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { section: 'Platform Command' },
    { to: '/admin/dashboard', icon: 'bi-speedometer2', label: 'Admin Dashboard' },
    { to: '/admin/analytics', icon: 'bi-graph-up-arrow', label: 'Reports & Analytics' },
    { to: '/admin/audit-logs', icon: 'bi-journal-code', label: 'Audit Log' },

    { section: 'Moderation & Approvals' },
    { to: '/admin/job-approvals', icon: 'bi-clock-history', label: 'Job Approval Queue', badge: pendingApprovalsCount, badgeVariant: 'warning' },
    { to: '/admin/reported-jobs', icon: 'bi-flag-fill', label: 'Reported Jobs', badge: reportedJobsCount, badgeVariant: 'danger' },
    { to: '/admin/company-verification', icon: 'bi-patch-check-fill', label: 'Company Verification', badge: pendingCompaniesCount, badgeVariant: 'info' },

    { section: 'Entities' },
    { to: '/admin/users', icon: 'bi-people-fill', label: 'All Users' },
    { to: '/admin/jobseekers', icon: 'bi-person-badge', label: 'Job Seekers' },
    { to: '/admin/recruiters', icon: 'bi-briefcase', label: 'Recruiters' },
    { to: '/admin/companies', icon: 'bi-building', label: 'Companies' },
    { to: '/admin/jobs', icon: 'bi-list-check', label: 'All Jobs' },
    { to: '/admin/applications', icon: 'bi-file-earmark-text-fill', label: 'Applications Overview' },

    { section: 'Taxonomy & CMS' },
    { to: '/admin/categories', icon: 'bi-tag-fill', label: 'Job Categories' },
    { to: '/admin/skills', icon: 'bi-lightning-charge-fill', label: 'Skills' },
    { to: '/admin/industries', icon: 'bi-diagram-3-fill', label: 'Industries' },
    { to: '/admin/locations', icon: 'bi-geo-alt-fill', label: 'Locations' },
    { to: '/admin/articles', icon: 'bi-newspaper', label: 'Career Articles' },

    { section: 'System' },
    { to: '/admin/notifications', icon: 'bi-bell-fill', label: 'Notifications', badge: unreadCount },
    { to: '/admin/profile', icon: 'bi-person-circle', label: 'Admin Profile' },
    { to: '/admin/settings', icon: 'bi-sliders', label: 'System Settings' }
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
              <span className="yjk-brand-logo-icon" style={{ background: 'var(--yjk-primary-dark)' }}>AD</span>
              <span className="fs-6">Admin Center</span>
            </Link>
            <button
              className="btn btn-sm btn-light d-lg-none"
              onClick={() => setMobileSidebarOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          {/* Admin badge */}
          <div className="px-3 py-2 border-bottom bg-dark text-white d-flex align-items-center justify-content-between">
            <span className="small text-secondary">YJK Control Plane</span>
            <span className="badge bg-success" style={{ fontSize: '0.65rem' }}>SYSTEM ONLINE</span>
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
                  end={item.to === '/admin/dashboard'}
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span className="flex-grow-1 text-truncate">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={`badge rounded-pill bg-${item.badgeVariant || 'primary'} small`} style={{ fontSize: '0.7rem' }}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Footer of Sidebar */}
          <div className="p-3 border-top mt-auto bg-light">
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-1"
            >
              <i className="bi bi-box-arrow-right"></i> Sign Out Admin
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
                YJK Super Admin Portal
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              {pendingApprovalsCount > 0 && (
                <Link to="/admin/job-approvals" className="btn btn-warning btn-sm d-none d-md-flex align-items-center gap-1 text-dark fw-semibold">
                  <i className="bi bi-exclamation-circle"></i>
                  <span>{pendingApprovalsCount} Pending Jobs</span>
                </Link>
              )}

              <Link
                to="/admin/notifications"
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

              <div className="d-flex align-items-center gap-2">
                <div
                  className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                  style={{ width: '34px', height: '34px', backgroundColor: 'var(--yjk-secondary)', fontSize: '0.85rem' }}
                >
                  PN
                </div>
                <span className="fw-semibold text-dark small d-none d-md-inline">Pooja Narang (Admin)</span>
              </div>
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
