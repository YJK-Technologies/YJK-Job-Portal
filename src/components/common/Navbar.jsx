import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'seeker') return '/seeker/dashboard';
    if (user.role === 'recruiter') return '/recruiter/dashboard';
    if (user.role === 'admin') return '/admin/dashboard';
    return '/';
  };

  return (
    <header className="yjk-navbar">
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light p-0">
          {/* Brand Logo */}
          <Link to="/" className="yjk-brand me-4">
            <span className="yjk-brand-logo-icon">YJK</span>
            <span>Job Portal</span>
          </Link>

          {/* Mobile Toggler */}
          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setIsNavCollapsed(!isNavCollapsed)}
            aria-controls="navbarContent"
            aria-expanded={!isNavCollapsed}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible Content */}
          <div className={`collapse navbar-collapse ${!isNavCollapsed ? 'show mt-3 mt-lg-0' : ''}`} id="navbarContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) => `nav-link yjk-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsNavCollapsed(true)}
                  end
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/jobs"
                  className={({ isActive }) => `nav-link yjk-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsNavCollapsed(true)}
                >
                  Find Jobs
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/companies"
                  className={({ isActive }) => `nav-link yjk-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsNavCollapsed(true)}
                >
                  Companies
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/career-advice"
                  className={({ isActive }) => `nav-link yjk-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsNavCollapsed(true)}
                >
                  Career Advice
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/about"
                  className={({ isActive }) => `nav-link yjk-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsNavCollapsed(true)}
                >
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/contact"
                  className={({ isActive }) => `nav-link yjk-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsNavCollapsed(true)}
                >
                  Contact
                </NavLink>
              </li>
            </ul>

            {/* Right Action Area */}
            <div className="d-flex align-items-center gap-2 flex-wrap">
              {user ? (
                <>
                  <Link
                    to={getDashboardLink()}
                    className="btn btn-yjk-outline-primary btn-sm d-flex align-items-center gap-1"
                    onClick={() => setIsNavCollapsed(true)}
                  >
                    <i className="bi bi-speedometer2"></i>
                    <span>Dashboard</span>
                  </Link>

                  {/* Notification Icon */}
                  <Link
                    to={
                      user.role === 'seeker' ? '/seeker/notifications' :
                      user.role === 'recruiter' ? '/recruiter/notifications' : '/admin/notifications'
                    }
                    className="btn btn-light btn-sm position-relative rounded-circle p-2 text-secondary"
                    title="Notifications"
                    onClick={() => setIsNavCollapsed(true)}
                  >
                    <i className="bi bi-bell-fill" style={{ fontSize: '1.05rem' }}></i>
                    {unreadCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                        {unreadCount}
                      </span>
                    )}
                  </Link>

                  {/* Profile Menu Dropdown */}
                  <div className="dropdown position-relative">
                    <button
                      className="btn btn-light btn-sm d-flex align-items-center gap-2 border rounded-pill px-2 py-1"
                      type="button"
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                    >
                      <div
                        className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                        style={{
                          width: '28px',
                          height: '28px',
                          backgroundColor: user.avatarBg || '#0f2e59',
                          fontSize: '0.8rem'
                        }}
                      >
                        {user.avatar || 'U'}
                      </div>
                      <span className="fw-semibold small d-none d-sm-inline">{user.fullName.split(' ')[0]}</span>
                      <i className="bi bi-chevron-down small text-muted"></i>
                    </button>

                    {showProfileMenu && (
                      <ul
                        className="dropdown-menu dropdown-menu-end show shadow-sm border py-2 mt-2"
                        style={{ position: 'absolute', right: 0, minWidth: '220px', zIndex: 1050 }}
                      >
                        <li className="px-3 py-2 border-bottom">
                          <div className="fw-bold text-dark">{user.fullName}</div>
                          <div className="text-muted small text-truncate">{user.email}</div>
                          <span className="badge bg-primary text-capitalize mt-1" style={{ fontSize: '0.7rem' }}>
                            {user.role} Account
                          </span>
                        </li>
                        <li>
                          <Link
                            to={getDashboardLink()}
                            className="dropdown-item py-2 small d-flex align-items-center gap-2"
                            onClick={() => { setShowProfileMenu(false); setIsNavCollapsed(true); }}
                          >
                            <i className="bi bi-speedometer2 text-muted"></i> Dashboard Overview
                          </Link>
                        </li>
                        {user.role === 'seeker' && (
                          <li>
                            <Link
                              to="/seeker/profile"
                              className="dropdown-item py-2 small d-flex align-items-center gap-2"
                              onClick={() => { setShowProfileMenu(false); setIsNavCollapsed(true); }}
                            >
                              <i className="bi bi-person-lines-fill text-muted"></i> My Candidate Profile
                            </Link>
                          </li>
                        )}
                        {user.role === 'recruiter' && (
                          <li>
                            <Link
                              to="/recruiter/company-profile"
                              className="dropdown-item py-2 small d-flex align-items-center gap-2"
                              onClick={() => { setShowProfileMenu(false); setIsNavCollapsed(true); }}
                            >
                              <i className="bi bi-building text-muted"></i> Company Profile
                            </Link>
                          </li>
                        )}
                        <li><hr className="dropdown-divider my-1" /></li>
                        <li>
                          <button
                            className="dropdown-item py-2 small text-danger d-flex align-items-center gap-2"
                            onClick={() => {
                              setShowProfileMenu(false);
                              handleLogout();
                            }}
                          >
                            <i className="bi bi-box-arrow-right"></i> Sign Out
                          </button>
                        </li>
                      </ul>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn btn-yjk-outline-primary btn-sm"
                    onClick={() => setIsNavCollapsed(true)}
                  >
                    Login
                  </Link>

                  <div className="dropdown">
                    <button
                      className="btn btn-yjk-primary btn-sm dropdown-toggle"
                      type="button"
                      id="registerDropdown"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                    >
                      Register
                    </button>
                    {showProfileMenu && (
                      <ul
                        className="dropdown-menu dropdown-menu-end show shadow-sm border py-1 mt-1"
                        style={{ position: 'absolute', right: 0, minWidth: '190px', zIndex: 1050 }}
                      >
                        <li>
                          <Link
                            to="/register/seeker"
                            className="dropdown-item py-2 small d-flex align-items-center gap-2"
                            onClick={() => { setShowProfileMenu(false); setIsNavCollapsed(true); }}
                          >
                            <i className="bi bi-person-fill text-primary"></i> As Job Seeker
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/register/recruiter"
                            className="dropdown-item py-2 small d-flex align-items-center gap-2"
                            onClick={() => { setShowProfileMenu(false); setIsNavCollapsed(true); }}
                          >
                            <i className="bi bi-briefcase-fill text-teal"></i> As Employer / Recruiter
                          </Link>
                        </li>
                      </ul>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};
