import React, { useState } from 'react';
import { useJobs } from '../../context/JobContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';

export const AuditLogPage = () => {
  const { auditLogs } = useJobs();
  const [filterAction, setFilterAction] = useState('ALL');

  const filteredLogs = auditLogs.filter(log => {
    if (filterAction === 'ALL') return true;
    return log.action.includes(filterAction);
  });

  return (
    <div className="audit-log-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h3 className="fw-bold text-dark mb-1">Administrative Audit Trail ({auditLogs.length})</h3>
          <p className="text-muted small mb-0">Immutable demonstration log of administrative moderation, job status transitions, and user actions</p>
        </div>
        <div className="d-flex gap-2">
          {['ALL', 'JOB', 'COMPANY', 'RESUME', 'STATUS'].map(tag => (
            <button
              key={tag}
              onClick={() => setFilterAction(tag)}
              className={`btn btn-sm ${filterAction === tag ? 'btn-yjk-primary' : 'btn-light border text-secondary'}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="table-responsive">
          <table className="table yjk-table align-middle mb-0">
            <thead>
              <tr>
                <th>Event & Timestamp</th>
                <th>Action Code</th>
                <th>Actor (User)</th>
                <th>Target Entity</th>
                <th>IP Address</th>
                <th>Audit Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map(log => (
                <tr key={log.id}>
                  <td>
                    <div className="fw-bold text-dark small">{log.timestamp.split('T')[0]}</div>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{log.timestamp.split('T')[1]?.replace('Z', '')}</span>
                  </td>
                  <td>
                    <span className="badge bg-dark font-monospace" style={{ fontSize: '0.72rem' }}>
                      {log.action}
                    </span>
                  </td>
                  <td>
                    <div className="small fw-semibold text-dark">{log.actorName}</div>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{log.actorEmail}</span>
                  </td>
                  <td>
                    <div className="small fw-semibold text-primary">{log.entityName}</div>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{log.entityType}</span>
                  </td>
                  <td>
                    <code className="small text-secondary">{log.ipAddress || '127.0.0.1'}</code>
                  </td>
                  <td>
                    <span className="small text-secondary">{log.details}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const AdminProfilePage = () => {
  const { user } = useAuth();
  return (
    <div className="admin-profile-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Administrator Profile</h3>
        <p className="text-muted small mb-0">Credentials and role attributes for YJK Job Portal control plane</p>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs" style={{ maxWidth: '680px' }}>
        <div className="d-flex align-items-center gap-3 mb-4">
          <div
            className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
            style={{ width: '64px', height: '64px', backgroundColor: 'var(--yjk-secondary)', fontSize: '1.5rem' }}
          >
            {user?.avatar || 'PN'}
          </div>
          <div>
            <h4 className="fw-bold text-dark mb-0">{user?.fullName || 'Pooja Narang'}</h4>
            <span className="badge bg-danger text-white small">SUPER ADMINISTRATOR</span>
          </div>
        </div>

        <div className="small border-top pt-3 d-flex flex-column gap-2 text-secondary">
          <div className="d-flex justify-content-between">
            <span className="text-muted">Email Address:</span>
            <strong className="text-dark">{user?.email || 'admin@yjkportal.com'}</strong>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">Security Clearance:</span>
            <strong className="text-dark">Tier 1 Full Platform Access</strong>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">Two-Factor Authentication:</span>
            <span className="badge bg-success small">Enforced & Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AdminSettingsPage = () => {
  const { showToast } = useNotifications();
  const [requireApproval, setRequireApproval] = useState(true);
  const [autoFlagSpam, setAutoFlagSpam] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Platform governance settings updated.', 'success');
  };

  return (
    <div className="admin-settings-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Platform Governance Settings</h3>
        <p className="text-muted small mb-0">Global moderation rules, approval workflows, and security guardrails</p>
      </div>

      <div className="card p-4 border rounded-3 bg-white shadow-xs" style={{ maxWidth: '680px' }}>
        <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Moderation Rules</h5>
        <form onSubmit={handleSave}>
          <div className="form-check form-switch mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="requireApprovalSwitch"
              checked={requireApproval}
              onChange={(e) => setRequireApproval(e.target.checked)}
            />
            <label className="form-check-label text-dark small fw-semibold" htmlFor="requireApprovalSwitch">
              Require Administrator Approval Before New Jobs Go Live
            </label>
            <div className="form-text small text-muted">
              When enabled, employer postings enter the Job Approval Queue prior to public indexing.
            </div>
          </div>

          <div className="form-check form-switch mb-4">
            <input
              className="form-check-input"
              type="checkbox"
              id="spamSwitch"
              checked={autoFlagSpam}
              onChange={(e) => setAutoFlagSpam(e.target.checked)}
            />
            <label className="form-check-label text-dark small fw-semibold" htmlFor="spamSwitch">
              Automated Keyword Flagging for Misleading Job Postings
            </label>
            <div className="form-text small text-muted">
              Flags postings requesting fees or offering suspicious quick payouts into the Reported Jobs queue.
            </div>
          </div>

          <button type="submit" className="btn btn-yjk-primary btn-sm px-4">
            Save System Policy
          </button>
        </form>
      </div>
    </div>
  );
};
