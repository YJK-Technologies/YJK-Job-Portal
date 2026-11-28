import React, { useState } from 'react';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatRelativeTime } from '../../utils/formatters.js';

export const SeekerNotificationsPage = () => {
  const { notifications, markAsRead, markAllAsRead } = useNotifications();
  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    return true;
  });

  return (
    <div className="seeker-notifications-page py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Notifications & Activity Feed</h3>
          <p className="text-muted small mb-0">Stay updated on application progress, recruiter messages, and alerts</p>
        </div>
        <button onClick={markAllAsRead} className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-check-all me-1"></i> Mark All as Read
        </button>
      </div>

      <div className="bg-white p-2 rounded-3 border mb-3 d-flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`btn btn-sm ${filter === 'all' ? 'btn-yjk-primary' : 'btn-light border-0 text-secondary'}`}
        >
          All Updates ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`btn btn-sm ${filter === 'unread' ? 'btn-yjk-primary' : 'btn-light border-0 text-secondary'}`}
        >
          Unread ({notifications.filter(n => !n.read).length})
        </button>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {filtered.length > 0 ? (
          <div className="list-group list-group-flush">
            {filtered.map((notif) => (
              <div
                key={notif.id}
                className={`list-group-item p-3 d-flex align-items-start gap-3 ${!notif.read ? 'bg-light' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => markAsRead(notif.id)}
              >
                <div
                  className={`rounded-circle p-2 d-flex align-items-center justify-content-center text-white flex-shrink-0 ${
                    notif.type === 'interview' ? 'bg-primary' :
                    notif.type === 'success' ? 'bg-teal' : 'bg-secondary'
                  }`}
                  style={{ width: '38px', height: '38px', backgroundColor: notif.type === 'success' ? 'var(--yjk-secondary)' : undefined }}
                >
                  <i className={`bi ${notif.type === 'interview' ? 'bi-calendar-event' : notif.type === 'success' ? 'bi-check-circle' : 'bi-bell'}`}></i>
                </div>

                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <h6 className="fw-bold text-dark mb-0 small">{notif.title}</h6>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                      {formatRelativeTime(notif.timestamp)}
                    </span>
                  </div>
                  <p className="text-secondary small mb-0">{notif.message}</p>
                </div>

                {!notif.read && (
                  <span className="badge bg-primary rounded-pill p-1 flex-shrink-0" style={{ width: '8px', height: '8px' }}></span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 text-muted small">
            <i className="bi bi-bell-slash display-5 d-block mb-2 text-muted"></i>
            No notifications found in this view.
          </div>
        )}
      </div>
    </div>
  );
};

export const SeekerSettingsPage = () => {
  const { user } = useAuth();
  const { showToast } = useNotifications();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [profileVisible, setProfileVisible] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  const handleSavePreferences = (e) => {
    e.preventDefault();
    showToast('Your notification and privacy preferences have been saved.', 'success');
  };

  return (
    <div className="seeker-settings-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Account & Privacy Settings</h3>
        <p className="text-muted small mb-0">Control notification frequencies, profile visibility to recruiters, and security</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          {/* Privacy & Recruiter Visibility */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Recruiter Visibility</h5>
            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="visibilitySwitch"
                checked={profileVisible}
                onChange={(e) => setProfileVisible(e.target.checked)}
              />
              <label className="form-check-label fw-semibold text-dark" htmlFor="visibilitySwitch">
                Make My Profile Searchable by Verified Recruiters
              </label>
              <div className="form-text small text-muted">
                When enabled, hiring managers can discover your resume for relevant opportunities.
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Notification Preferences</h5>
            <form onSubmit={handleSavePreferences}>
              <div className="form-check mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="emailAlertsCheck"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                />
                <label className="form-check-label text-dark small fw-semibold" htmlFor="emailAlertsCheck">
                  Email updates on application status changes
                </label>
              </div>

              <div className="form-check mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="smsCheck"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                />
                <label className="form-check-label text-dark small fw-semibold" htmlFor="smsCheck">
                  SMS notifications for scheduled interviews
                </label>
              </div>

              <button type="submit" className="btn btn-yjk-primary btn-sm px-3">
                Save Preferences
              </button>
            </form>
          </div>

          {/* Danger Zone */}
          <div className="card p-4 border border-danger-subtle rounded-3 bg-white shadow-xs">
            <h5 className="fw-bold text-danger border-bottom border-danger-subtle pb-2 mb-3">
              Account Management
            </h5>
            <p className="small text-secondary mb-3">
              In this frontend demo environment, signing out or clearing demo data resets your session to the default mock baseline.
            </p>
            <button
              onClick={() => showToast('To clear session data, click "Reset Data" in the top demo banner.', 'info')}
              className="btn btn-outline-danger btn-sm align-self-start"
            >
              Reset Demo Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
