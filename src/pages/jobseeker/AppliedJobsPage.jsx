import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const AppliedJobsPage = () => {
  const { user } = useAuth();
  const { applications } = useJobs();
  const [statusFilter, setStatusFilter] = useState('All');

  const myApplications = applications.filter(
    a => a.candidateEmail === user?.email || a.candidateId === user?.id
  );

  const statuses = ['All', 'Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Offered', 'Rejected', 'Withdrawn'];

  const filtered = myApplications.filter(app => {
    if (statusFilter === 'All') return true;
    return app.status === statusFilter;
  });

  return (
    <div className="applied-jobs-page py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">My Submitted Applications ({myApplications.length})</h3>
          <p className="text-muted small mb-0">Monitor hiring stages, interview invitations, and status milestones</p>
        </div>
        <Link to="/jobs" className="btn btn-yjk-primary btn-sm">
          <i className="bi bi-search me-1"></i> Search More Roles
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-2 rounded-3 border mb-4 d-flex gap-1 flex-wrap overflow-auto">
        {statuses.map(st => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`btn btn-sm ${statusFilter === st ? 'btn-yjk-primary' : 'btn-light border-0 text-secondary'}`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Applications Table */}
      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {filtered.length > 0 ? (
          <div className="table-responsive">
            <table className="table yjk-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Job Title & Position</th>
                  <th>Company</th>
                  <th>Applied On</th>
                  <th>Status</th>
                  <th>Next Stage</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(app => (
                  <tr key={app.id}>
                    <td>
                      <Link to={`/jobs/${app.jobId}`} className="fw-bold text-dark text-decoration-none">
                        {app.jobTitle}
                      </Link>
                      <div className="small text-muted" style={{ fontSize: '0.75rem' }}>
                        Ref: {app.id}
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <span
                          className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                          style={{ width: '28px', height: '28px', backgroundColor: app.companyLogoBg || 'var(--yjk-primary)', fontSize: '0.75rem' }}
                        >
                          {app.companyLogo || 'CO'}
                        </span>
                        <span className="small text-dark fw-semibold">{app.companyName}</span>
                      </div>
                    </td>
                    <td className="small text-secondary">{app.appliedDate}</td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                    <td>
                      {app.status === 'Interview Scheduled' && app.interview ? (
                        <span className="badge bg-primary text-white small">
                          <i className="bi bi-calendar-event me-1"></i> {app.interview.date} ({app.interview.time})
                        </span>
                      ) : app.status === 'Shortlisted' ? (
                        <span className="text-teal small fw-semibold">
                          <i className="bi bi-check2 me-1"></i> Interview Setup Pending
                        </span>
                      ) : app.status === 'Offered' ? (
                        <span className="badge bg-success text-white small">
                          <i className="bi bi-award me-1"></i> Offer Dispatched
                        </span>
                      ) : (
                        <span className="text-muted small">&mdash;</span>
                      )}
                    </td>
                    <td className="text-end">
                      <Link
                        to={`/seeker/tracking?appId=${app.id}`}
                        className="btn btn-yjk-outline-primary btn-sm py-1 px-3"
                      >
                        Track Status &rarr;
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4">
            <EmptyState
              icon="bi-file-earmark-check"
              title="No applications in this category"
              message={myApplications.length === 0
                ? "You have not submitted any applications yet. Browse jobs to apply directly."
                : `There are no applications currently with "${statusFilter}" status.`}
              actionText="Search Available Jobs"
              onAction={() => window.location.href = '/jobs'}
            />
          </div>
        )}
      </div>
    </div>
  );
};
