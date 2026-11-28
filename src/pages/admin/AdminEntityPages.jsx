import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { INITIAL_RECRUITERS } from '../../data/recruitersData.js';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { Pagination } from '../../components/common/Pagination.jsx';
import { paginate } from '../../utils/helpers.js';

export const UserManagementPage = ({ defaultRoleFilter = 'All' }) => {
  const { candidates } = useJobs();
  const { showToast } = useNotifications();

  const [roleFilter, setRoleFilter] = useState(defaultRoleFilter);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Combine candidates, recruiters, and admin
  const allUsers = useMemo(() => {
    const list = [];
    // Admin
    list.push({
      id: 'admin-1',
      fullName: 'Pooja Narang',
      email: 'admin@yjkportal.com',
      role: 'Admin',
      location: 'Mumbai, India',
      status: 'Active',
      joinedDate: '2026-01-15'
    });

    // Recruiters
    INITIAL_RECRUITERS.forEach(r => {
      list.push({
        id: r.id,
        fullName: r.fullName,
        email: r.email,
        role: 'Recruiter',
        company: r.companyName,
        location: 'Bangalore, India',
        status: 'Active',
        joinedDate: '2026-03-10'
      });
    });

    // Seekers
    candidates.forEach(c => {
      list.push({
        id: c.id,
        fullName: c.fullName,
        email: c.email,
        role: 'Job Seeker',
        headline: c.professionalHeadline,
        location: c.currentLocation,
        status: 'Active',
        joinedDate: '2026-04-12'
      });
    });

    return list;
  }, [candidates]);

  const filteredUsers = useMemo(() => {
    return allUsers.filter(u => {
      const matchRole =
        roleFilter === 'All' ||
        (roleFilter === 'Seekers' && u.role === 'Job Seeker') ||
        (roleFilter === 'Recruiters' && u.role === 'Recruiter') ||
        (roleFilter === 'Admin' && u.role === 'Admin');

      const matchSearch =
        !searchTerm.trim() ||
        u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.location.toLowerCase().includes(searchTerm.toLowerCase());

      return matchRole && matchSearch;
    });
  }, [allUsers, roleFilter, searchTerm]);

  const paginationData = paginate(filteredUsers, currentPage, 10);

  const handleToggleUser = (user) => {
    showToast(`User status for ${user.fullName} toggled in demo state.`, 'info');
  };

  return (
    <div className="user-management-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h3 className="fw-bold text-dark mb-1">User Management Directory ({filteredUsers.length})</h3>
          <p className="text-muted small mb-0">Control candidate accounts, employer profiles, and staff role permissions</p>
        </div>
        <div className="d-flex gap-2">
          {['All', 'Seekers', 'Recruiters', 'Admin'].map(r => (
            <button
              key={r}
              onClick={() => { setRoleFilter(r); setCurrentPage(1); }}
              className={`btn btn-sm ${roleFilter === r ? 'btn-yjk-primary' : 'btn-light border text-secondary'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-3 rounded-3 border mb-4 shadow-xs">
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0 text-muted">
            <i className="bi bi-search text-primary"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0 bg-light"
            placeholder="Search users by name, email, or location..."
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="table-responsive">
          <table className="table yjk-table align-middle mb-0">
            <thead>
              <tr>
                <th>User Details</th>
                <th>Role</th>
                <th>Location / Organization</th>
                <th>Account Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginationData.items.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="fw-bold text-dark small">{u.fullName}</div>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{u.email}</span>
                  </td>
                  <td>
                    <span className={`badge ${
                      u.role === 'Admin' ? 'bg-danger' :
                      u.role === 'Recruiter' ? 'bg-teal text-white' : 'bg-primary'
                    }`} style={{ backgroundColor: u.role === 'Recruiter' ? 'var(--yjk-secondary)' : undefined }}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    <span className="small text-secondary">{u.company || u.location}</span>
                  </td>
                  <td>
                    <span className="badge bg-success-subtle text-success border border-success-subtle small">
                      {u.status}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      onClick={() => handleToggleUser(u)}
                      className="btn btn-outline-secondary btn-sm py-1 px-2"
                      style={{ fontSize: '0.78rem' }}
                    >
                      Suspend / Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-top">
          <Pagination
            currentPage={paginationData.currentPage}
            totalPages={paginationData.totalPages}
            totalItems={paginationData.totalItems}
            startIndex={paginationData.startIndex}
            endIndex={paginationData.endIndex}
            onPageChange={(p) => setCurrentPage(p)}
          />
        </div>
      </div>
    </div>
  );
};

export const JobManagementPage = () => {
  const { jobs, changeJobStatus, deleteJob } = useJobs();
  const { showToast } = useNotifications();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredJobs = useMemo(() => {
    return jobs.filter(j => {
      const matchStatus = statusFilter === 'All' || j.status === statusFilter;
      const matchSearch = !searchTerm.trim() ||
        j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.location.toLowerCase().includes(searchTerm.toLowerCase());

      return matchStatus && matchSearch;
    });
  }, [jobs, statusFilter, searchTerm]);

  const paginationData = paginate(filteredJobs, currentPage, 10);

  return (
    <div className="job-management-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h3 className="fw-bold text-dark mb-1">Master Jobs Registry ({filteredJobs.length})</h3>
          <p className="text-muted small mb-0">Platform-wide administration of all active, pending, and archived positions</p>
        </div>
        <Link to="/admin/job-approvals" className="btn btn-warning btn-sm text-dark fw-bold">
          <i className="bi bi-clock-history me-1"></i> Job Approvals Queue
        </Link>
      </div>

      <div className="bg-white p-3 rounded-3 border mb-4 shadow-xs">
        <div className="row g-2 align-items-center">
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0 text-muted">
                <i className="bi bi-search text-primary"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-light"
                placeholder="Search master job index by title, employer, or city..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              />
            </div>
          </div>
          <div className="col-md-4">
            <select
              className="form-select bg-light text-secondary"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="All">All Job Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending Approval">Pending Approval</option>
              <option value="Paused">Paused</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="table-responsive">
          <table className="table yjk-table align-middle mb-0">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Hiring Company</th>
                <th>Location & Mode</th>
                <th>Status</th>
                <th>Posted Date</th>
                <th className="text-end">Admin Controls</th>
              </tr>
            </thead>
            <tbody>
              {paginationData.items.map(job => (
                <tr key={job.id}>
                  <td>
                    <Link to={`/jobs/${job.id}`} className="fw-bold text-dark text-decoration-none">
                      {job.title}
                    </Link>
                    <div className="small text-muted" style={{ fontSize: '0.75rem' }}>ID: {job.id}</div>
                  </td>
                  <td>
                    <span className="small text-secondary fw-semibold">{job.companyName}</span>
                  </td>
                  <td>
                    <span className="small text-dark">{job.location} &bull; {job.workMode}</span>
                  </td>
                  <td>
                    <StatusBadge status={job.status} />
                  </td>
                  <td className="small text-muted">{job.postedDate}</td>
                  <td className="text-end">
                    <div className="d-flex align-items-center justify-content-end gap-1">
                      <Link to={`/jobs/${job.id}`} className="btn btn-outline-secondary btn-sm py-1 px-2" style={{ fontSize: '0.78rem' }}>
                        View
                      </Link>
                      {job.status === 'Active' ? (
                        <button
                          onClick={() => { changeJobStatus(job.id, 'Closed'); showToast(`Job ${job.title} closed.`, 'info'); }}
                          className="btn btn-outline-warning btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem' }}
                        >
                          Close
                        </button>
                      ) : (
                        <button
                          onClick={() => { changeJobStatus(job.id, 'Active'); showToast(`Job ${job.title} activated.`, 'success'); }}
                          className="btn btn-outline-success btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem' }}
                        >
                          Activate
                        </button>
                      )}
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete ${job.title}?`)) {
                            deleteJob(job.id);
                            showToast(`Job ${job.title} deleted.`, 'danger');
                          }
                        }}
                        className="btn btn-outline-danger btn-sm py-1 px-2"
                        style={{ fontSize: '0.78rem' }}
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-top">
          <Pagination
            currentPage={paginationData.currentPage}
            totalPages={paginationData.totalPages}
            totalItems={paginationData.totalItems}
            startIndex={paginationData.startIndex}
            endIndex={paginationData.endIndex}
            onPageChange={(p) => setCurrentPage(p)}
          />
        </div>
      </div>
    </div>
  );
};

export const CompanyManagementPage = () => {
  const { companies } = useJobs();
  return (
    <div className="company-management-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Company Management Directory ({companies.length})</h3>
          <p className="text-muted small mb-0">Platform employer profiles, verified credentials, and branding settings</p>
        </div>
        <Link to="/admin/company-verification" className="btn btn-yjk-primary btn-sm">
          <i className="bi bi-patch-check me-1"></i> Verification Queue
        </Link>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="table-responsive">
          <table className="table yjk-table align-middle mb-0">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Industry</th>
                <th>Headquarters</th>
                <th>Verification</th>
                <th>Active Roles</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(c => (
                <tr key={c.id}>
                  <td>
                    <div className="fw-bold text-dark small">{c.name}</div>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{c.website}</span>
                  </td>
                  <td>
                    <span className="small text-secondary">{c.industry}</span>
                  </td>
                  <td>
                    <span className="small text-dark">{c.headquarters} &bull; {c.size}</span>
                  </td>
                  <td>
                    {c.verified ? (
                      <span className="badge bg-success-subtle text-success border border-success-subtle small">
                        <i className="bi bi-patch-check-fill me-1"></i> Verified
                      </span>
                    ) : (
                      <span className="badge bg-warning-subtle text-warning-emphasis border small">
                        Pending
                      </span>
                    )}
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border small">
                      {c.openPositionsCount || 2} Openings
                    </span>
                  </td>
                  <td className="text-end">
                    <Link to={`/companies/${c.id}`} className="btn btn-outline-secondary btn-sm py-1 px-2" style={{ fontSize: '0.78rem' }}>
                      Profile
                    </Link>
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

export const ApplicationOverviewPage = () => {
  const { applications } = useJobs();
  return (
    <div className="application-overview-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Application Overview ({applications.length})</h3>
        <p className="text-muted small mb-0">Master stream of all job applications processed across all registered companies</p>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="table-responsive">
          <table className="table yjk-table align-middle mb-0">
            <thead>
              <tr>
                <th>Applicant Name</th>
                <th>Job Position</th>
                <th>Hiring Company</th>
                <th>Submitted Date</th>
                <th>Hiring Stage</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id}>
                  <td>
                    <div className="fw-bold text-dark small">{app.candidateName}</div>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{app.candidateEmail}</span>
                  </td>
                  <td>
                    <span className="small text-dark fw-semibold">{app.jobTitle}</span>
                  </td>
                  <td>
                    <span className="small text-primary">{app.companyName}</span>
                  </td>
                  <td className="small text-muted">{app.appliedDate}</td>
                  <td>
                    <StatusBadge status={app.status} />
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
