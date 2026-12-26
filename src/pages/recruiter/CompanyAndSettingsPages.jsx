import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { formatRelativeTime } from '../../utils/formatters.js';

export const CompanyProfilePage = () => {
  const { user } = useAuth();
  const { companies, jobs } = useJobs();

  const company = companies.find(c => c.id === user?.companyId) || companies[0];
  const companyJobs = jobs.filter(j => j.companyId === company.id && j.status === 'Active');

  return (
    <div className="company-profile-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h3 className="fw-bold text-dark mb-1">Company Profile & Employer Branding</h3>
          <p className="text-muted small mb-0">How your organization appears to job seekers on YJK Job Portal</p>
        </div>
        <div className="d-flex gap-2">
          <Link to={`/companies/${company.id}`} className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-eye me-1"></i> Public View
          </Link>
          <Link to="/recruiter/edit-company-profile" className="btn btn-yjk-secondary btn-sm">
            <i className="bi bi-pencil me-1"></i> Edit Branding
          </Link>
        </div>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white mb-4 shadow-xs">
        <div className="d-flex gap-4 align-items-start flex-wrap">
          <div
            className="rounded-3 text-white d-flex align-items-center justify-content-center fw-bold shadow-sm"
            style={{ width: '72px', height: '72px', backgroundColor: company.logoBg || 'var(--yjk-primary)', fontSize: '1.8rem' }}
          >
            {company.logo}
          </div>
          <div>
            <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
              <h2 className="fw-bold text-dark mb-0 fs-3">{company.name}</h2>
              {company.verified ? (
                <span className="badge bg-success-subtle text-success border border-success-subtle small d-flex align-items-center gap-1">
                  <i className="bi bi-patch-check-fill"></i> Verified Enterprise
                </span>
              ) : (
                <span className="badge bg-warning-subtle text-warning-emphasis border small">
                  Verification Pending
                </span>
              )}
            </div>
            <p className="text-muted small mb-2">{company.tag}</p>
            <div className="d-flex align-items-center gap-3 text-secondary small flex-wrap">
              <span><i className="bi bi-geo-alt me-1 text-primary"></i> {company.headquarters}</span>
              <span><i className="bi bi-people me-1 text-teal"></i> {company.size}</span>
              <span><i className="bi bi-globe me-1"></i> {company.website}</span>
              <span><i className="bi bi-star-fill text-warning me-1"></i> <strong>{company.rating}</strong> ({company.reviewCount} reviews)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">About the Organization</h5>
            <p className="text-secondary small" style={{ lineHeight: 1.8 }}>
              {company.description}
            </p>
          </div>

          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Company Perks & Culture</h5>
            <div className="row g-2">
              {company.perks?.map((perk, idx) => (
                <div key={idx} className="col-sm-6">
                  <div className="p-2 bg-light rounded border small d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-teal"></i>
                    <span>{perk}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h6 className="fw-bold text-dark mb-2">Live Job Vacancies ({companyJobs.length})</h6>
            <p className="small text-muted mb-3">Active postings linked to this corporate brand</p>
            <div className="d-flex flex-column gap-2 mb-3">
              {companyJobs.slice(0, 4).map(j => (
                <div key={j.id} className="p-2 bg-light rounded border small">
                  <Link to={`/jobs/${j.id}`} className="fw-bold text-dark text-decoration-none d-block text-truncate">
                    {j.title}
                  </Link>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>{j.location} &bull; {j.salaryDisplay}</span>
                </div>
              ))}
            </div>
            <Link to="/recruiter/manage-jobs" className="btn btn-outline-secondary btn-sm w-100">
              Manage Postings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export const EditCompanyProfilePage = () => {
  const { user } = useAuth();
  const { companies, verifyCompany } = useJobs();
  const { showToast } = useNotifications();
  const company = companies.find(c => c.id === user?.companyId) || companies[0];

  const [name, setName] = useState(company.name);
  const [tag, setTag] = useState(company.tag);
  const [description, setDescription] = useState(company.description);
  const [headquarters, setHeadquarters] = useState(company.headquarters);
  const [website, setWebsite] = useState(company.website);
  const [size, setSize] = useState(company.size);
  const [perksString, setPerksString] = useState((company.perks || []).join('\n'));
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));
    setSaving(false);
    showToast('Company branding profile updated successfully!', 'success');
  };

  return (
    <div className="edit-company-profile py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Edit Company Branding</h3>
          <p className="text-muted small mb-0">Update corporate biography, culture perks, and contact coordinates</p>
        </div>
        <Link to="/recruiter/company-profile" className="btn btn-outline-secondary btn-sm">
          &larr; Back to Profile
        </Link>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSave}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label small fw-bold text-dark">Company Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold text-dark">One-Line Tagline / Specialization</label>
              <input
                type="text"
                className="form-control"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold text-dark">Headquarters City</label>
              <input
                type="text"
                className="form-control"
                value={headquarters}
                onChange={(e) => setHeadquarters(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-bold text-dark">Employee Size</label>
              <select
                className="form-select"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                <option value="10 - 50 employees">10 - 50 employees</option>
                <option value="50 - 200 employees">50 - 200 employees</option>
                <option value="200 - 500 employees">200 - 500 employees</option>
                <option value="500 - 1,000 employees">500 - 1,000 employees</option>
                <option value="1,000 - 5,000 employees">1,000 - 5,000 employees</option>
                <option value="5,000+ employees">5,000+ employees</option>
              </select>
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold text-dark">Official Website</label>
              <input
                type="url"
                className="form-control"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold text-dark">About Company / Overview</label>
              <textarea
                rows="4"
                className="form-control"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="col-12">
              <label className="form-label small fw-bold text-dark">Company Perks (One per line)</label>
              <textarea
                rows="4"
                className="form-control"
                value={perksString}
                onChange={(e) => setPerksString(e.target.value)}
              ></textarea>
            </div>

            <div className="col-12 mt-4 pt-3 border-top d-flex justify-content-end gap-2">
              <Link to="/recruiter/company-profile" className="btn btn-outline-secondary px-4">
                Cancel
              </Link>
              <button type="submit" className="btn btn-yjk-secondary px-4 fw-semibold" disabled={saving}>
                {saving ? 'Saving Changes...' : 'Save Company Profile'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export const RecruiterNotificationsPage = () => {
  const { notifications, markAsRead, markAllAsRead } = useNotifications();
  return (
    <div className="recruiter-notifications-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Recruiter Notifications</h3>
          <p className="text-muted small mb-0">Candidate submissions, interview confirmations, and compliance notices</p>
        </div>
        <button onClick={markAllAsRead} className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-check-all me-1"></i> Mark All as Read
        </button>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="list-group list-group-flush">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`list-group-item p-3 d-flex align-items-start gap-3 ${!notif.read ? 'bg-light' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => markAsRead(notif.id)}
            >
              <div
                className="rounded-circle p-2 d-flex align-items-center justify-content-center text-white flex-shrink-0 bg-primary"
                style={{ width: '36px', height: '36px' }}
              >
                <i className="bi bi-bell"></i>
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const RecruiterSettingsPage = () => {
  const { showToast } = useNotifications();
  const [notifyNewApplicant, setNotifyNewApplicant] = useState(true);
  const [notifyInterviewStatus, setNotifyInterviewStatus] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Recruitment preferences saved.', 'success');
  };

  return (
    <div className="recruiter-settings-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Recruiter Account Settings</h3>
        <p className="text-muted small mb-0">Manage notifications, hiring alerts, and team access credentials</p>
      </div>

      <div className="card p-4 border rounded-3 bg-white shadow-xs" style={{ maxWidth: '680px' }}>
        <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Notification Preferences</h5>
        <form onSubmit={handleSave}>
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="notifyApplicantCheck"
              checked={notifyNewApplicant}
              onChange={(e) => setNotifyNewApplicant(e.target.checked)}
            />
            <label className="form-check-label text-dark small fw-semibold" htmlFor="notifyApplicantCheck">
              Send instant email when a candidate submits an application
            </label>
          </div>

          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="notifyInterviewCheck"
              checked={notifyInterviewStatus}
              onChange={(e) => setNotifyInterviewStatus(e.target.checked)}
            />
            <label className="form-check-label text-dark small fw-semibold" htmlFor="notifyInterviewCheck">
              Send calendar reminders 30 minutes before candidate interview loops
            </label>
          </div>

          <button type="submit" className="btn btn-yjk-secondary btn-sm px-4">
            Save Settings
          </button>
        </form>
      </div>
    </div>
  );
};
