import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { useNavigate } from 'react-router-dom';

export const DemoRoleSwitcher = () => {
  const { user, loginAsDemo, logout, DEMO_ACCOUNTS } = useAuth();
  const { resetDemoData } = useJobs();
  const { showToast } = useNotifications();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleSwitch = (role) => {
    const loggedUser = loginAsDemo(role);
    showToast(`Switched demo session to ${loggedUser.fullName} (${role.toUpperCase()})`, 'info', 'Demo Role Activated');
    if (role === 'seeker') navigate('/seeker/dashboard');
    else if (role === 'recruiter') navigate('/recruiter/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  const handleReset = () => {
    if (window.confirm('Reset all demo jobs, applications, and saved states back to initial defaults?')) {
      resetDemoData();
      showToast('All demo data has been reset to default mock state.', 'success', 'Demo Reset');
    }
  };

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="btn btn-dark btn-sm position-fixed bottom-0 start-0 m-3 shadow-lg d-flex align-items-center gap-2"
        style={{ zIndex: 1040, opacity: 0.9 }}
        title="Open Demo Role Switcher"
      >
        <i className="bi bi-people-fill text-warning"></i>
        <span className="small">Demo Roles ({user ? user.role.toUpperCase() : 'GUEST'})</span>
      </button>
    );
  }

  return (
    <div
      className="py-1 px-3 border-bottom d-flex align-items-center justify-content-between flex-wrap gap-2 text-white"
      style={{ backgroundColor: 'var(--yjk-primary-dark)', fontSize: '0.8rem', zIndex: 1030 }}
    >
      <div className="d-flex align-items-center gap-2">
        <span className="badge bg-warning text-dark fw-bold text-uppercase px-2 py-1">
          Demo Mode
        </span>
        <span className="text-light d-none d-md-inline">
          Active Role: <strong className="text-white">{user ? `${user.fullName} (${user.role.toUpperCase()})` : 'Public Guest'}</strong>
        </span>
        <span className="text-secondary d-none d-lg-inline">| Simulated Authentication Only</span>
      </div>

      <div className="d-flex align-items-center gap-2 flex-wrap">
        <button
          onClick={() => handleSwitch('seeker')}
          className={`btn btn-xs py-1 px-2 rounded ${user?.role === 'seeker' ? 'btn-light fw-bold text-primary' : 'btn-outline-light'}`}
          style={{ fontSize: '0.75rem' }}
        >
          <i className="bi bi-person-badge me-1"></i>
          Seeker
        </button>

        <button
          onClick={() => handleSwitch('recruiter')}
          className={`btn btn-xs py-1 px-2 rounded ${user?.role === 'recruiter' ? 'btn-light fw-bold text-success' : 'btn-outline-light'}`}
          style={{ fontSize: '0.75rem' }}
        >
          <i className="bi bi-briefcase-fill me-1"></i>
          Recruiter
        </button>

        <button
          onClick={() => handleSwitch('admin')}
          className={`btn btn-xs py-1 px-2 rounded ${user?.role === 'admin' ? 'btn-light fw-bold text-danger' : 'btn-outline-light'}`}
          style={{ fontSize: '0.75rem' }}
        >
          <i className="bi bi-shield-lock-fill me-1"></i>
          Admin
        </button>

        {user && (
          <button
            onClick={() => {
              logout();
              navigate('/');
              showToast('Logged out of demo session.', 'info');
            }}
            className="btn btn-outline-danger btn-xs py-1 px-2 rounded"
            style={{ fontSize: '0.75rem' }}
            title="Log Out"
          >
            <i className="bi bi-box-arrow-right me-1"></i>
            Logout
          </button>
        )}

        <button
          onClick={handleReset}
          className="btn btn-outline-warning btn-xs py-1 px-2 rounded ms-1"
          style={{ fontSize: '0.75rem' }}
          title="Reset sample jobs, applications & profiles back to factory state"
        >
          <i className="bi bi-arrow-counterclockwise me-1"></i>
          Reset Data
        </button>

        <button
          onClick={() => setCollapsed(true)}
          className="btn btn-link text-white-50 p-0 ms-1"
          title="Minimize demo banner"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>
    </div>
  );
};
