import React from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { JOB_CATEGORIES } from '../../data/categoriesSkillsData.js';

export const AdminDashboardPage = () => {
  const { jobs, companies, applications, candidates, auditLogs } = useJobs();

  const totalUsers = candidates.length + 12 + 1; // 20 seekers + 12 recruiters + 1 admin
  const totalJobs = jobs.length;
  const activeJobs = jobs.filter(j => j.status === 'Active').length;
  const pendingApprovals = jobs.filter(j => j.status === 'Pending Approval').length;
  const reportedJobs = jobs.filter(j => j.isReported).length;
  const pendingCompanies = companies.filter(c => c.verificationStatus === 'Pending Verification').length;

  return (
    <div className="admin-dashboard-page">
      {/* Top Welcome */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Super Administrator Control Center 🛡️</h2>
          <p className="text-muted small mb-0">Platform telemetry, compliance moderation queues, and user registry</p>
        </div>
        <div className="d-flex gap-2">
          {pendingApprovals > 0 && (
            <Link to="/admin/job-approvals" className="btn btn-warning btn-sm text-dark fw-bold">
              <i className="bi bi-clock-history me-1"></i> {pendingApprovals} Jobs Awaiting Approval
            </Link>
          )}
          {reportedJobs > 0 && (
            <Link to="/admin/reported-jobs" className="btn btn-danger btn-sm">
              <i className="bi bi-flag-fill me-1"></i> {reportedJobs} Reported Jobs
            </Link>
          )}
        </div>
      </div>

      {/* Primary KPI Metrics */}
      <div className="row g-3 mb-4">
        <div className="col-xl-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Total Registered Users</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">{totalUsers}</h3>
              <span className="text-muted small">20 Seekers &bull; 12 Recruiters</span>
            </div>
            <div className="metric-icon-wrap bg-primary-subtle-custom text-primary">
              <i className="bi bi-people-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Total Job Listings</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">{totalJobs}</h3>
              <span className="text-success small fw-semibold">{activeJobs} Active &bull; {totalJobs - activeJobs} Inactive</span>
            </div>
            <div className="metric-icon-wrap bg-teal-subtle text-teal">
              <i className="bi bi-briefcase-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-sm-6">
          <div className="metric-card border-warning">
            <div>
              <span className="text-muted small fw-semibold">Approval Queue</span>
              <h3 className="fw-bold text-warning mt-1 mb-0">{pendingApprovals}</h3>
              <span className="text-muted small">Pending review</span>
            </div>
            <div className="metric-icon-wrap bg-warning-subtle text-warning">
              <i className="bi bi-hourglass-split"></i>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-sm-6">
          <div className="metric-card border-danger">
            <div>
              <span className="text-muted small fw-semibold">Reported Listings</span>
              <h3 className="fw-bold text-danger mt-1 mb-0">{reportedJobs}</h3>
              <span className="text-muted small">Fraud flags</span>
            </div>
            <div className="metric-icon-wrap bg-danger-subtle text-danger">
              <i className="bi bi-exclamation-triangle-fill"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Analytics Bar */}
      <div className="row g-4 mb-4">
        <div className="col-lg-8">
          {/* Monthly Registrations & Hiring Trends */}
          <div className="card p-4 border rounded-3 bg-white shadow-xs h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark mb-0">Platform Growth Velocity (2026)</h5>
              <span className="badge bg-light text-secondary border small">Simulated Telemetry</span>
            </div>

            {/* Visual Bar Chart Demonstration */}
            <div className="p-3 bg-light rounded-3 border">
              <div className="d-flex justify-content-between align-items-end" style={{ height: '180px' }}>
                {[
                  { month: 'May', seekers: 45, recruiters: 8 },
                  { month: 'Jun', seekers: 62, recruiters: 12 },
                  { month: 'Jul', seekers: 78, recruiters: 14 },
                  { month: 'Aug', seekers: 95, recruiters: 18 },
                  { month: 'Sep', seekers: 110, recruiters: 22 },
                  { month: 'Oct', seekers: 135, recruiters: 28 }
                ].map((item, i) => (
                  <div key={i} className="text-center flex-fill">
                    <div className="d-flex justify-content-center align-items-end gap-1 mb-2" style={{ height: '140px' }}>
                      <div
                        className="bg-primary rounded-top"
                        style={{ width: '18px', height: `${(item.seekers / 140) * 100}%` }}
                        title={`${item.seekers} New Seekers`}
                      ></div>
                      <div
                        className="bg-teal rounded-top"
                        style={{ width: '18px', height: `${(item.recruiters / 35) * 100}%`, backgroundColor: 'var(--yjk-secondary)' }}
                        title={`${item.recruiters} New Recruiters`}
                      ></div>
                    </div>
                    <span className="small text-muted fw-bold">{item.month}</span>
                  </div>
                ))}
              </div>
              <div className="d-flex justify-content-center gap-4 mt-3 pt-2 border-top small">
                <span className="d-flex align-items-center gap-2">
                  <span className="rounded-circle bg-primary d-inline-block" style={{ width: '10px', height: '10px' }}></span>
                  Job Seekers
                </span>
                <span className="d-flex align-items-center gap-2">
                  <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', backgroundColor: 'var(--yjk-secondary)' }}></span>
                  Recruiters & Employers
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          {/* Jobs by Category Breakdown */}
          <div className="card p-4 border rounded-3 bg-white shadow-xs h-100">
            <h5 className="fw-bold text-dark mb-3">Jobs by Category</h5>
            <div className="d-flex flex-column gap-3">
              {JOB_CATEGORIES.slice(0, 5).map((cat) => {
                const count = jobs.filter(j => j.title.toLowerCase().includes(cat.name.split(' ')[0].toLowerCase()) || j.department?.toLowerCase().includes(cat.name.split(' ')[0].toLowerCase())).length + 3;
                const percentage = Math.min(100, Math.round((count / jobs.length) * 100));
                return (
                  <div key={cat.id}>
                    <div className="d-flex justify-content-between small mb-1">
                      <span className="fw-semibold text-dark text-truncate" style={{ maxWidth: '180px' }}>{cat.name}</span>
                      <strong className="text-secondary">{count} Jobs ({percentage}%)</strong>
                    </div>
                    <div className="progress" style={{ height: '6px' }}>
                      <div
                        className="progress-bar"
                        style={{ width: `${percentage}%`, backgroundColor: 'var(--yjk-primary)' }}
                        role="progressbar"
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link to="/admin/jobs" className="btn btn-outline-secondary btn-sm w-100 mt-4">
              View Master Job Table &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Two Column Table Layout: Pending Approvals & Recent Audit Logs */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card p-4 border rounded-3 bg-white shadow-xs h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark mb-0">Job Approval Queue</h5>
              <Link to="/admin/job-approvals" className="small text-primary text-decoration-none fw-semibold">
                Manage Queue ({pendingApprovals}) &rarr;
              </Link>
            </div>

            {pendingApprovals > 0 ? (
              <div className="d-flex flex-column gap-3">
                {jobs.filter(j => j.status === 'Pending Approval').map(pj => (
                  <div key={pj.id} className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="fw-bold text-dark mb-1 small">{pj.title}</h6>
                      <div className="text-muted small">
                        {pj.companyName} &bull; {pj.location}
                      </div>
                    </div>
                    <Link to="/admin/job-approvals" className="btn btn-yjk-primary btn-sm py-1 px-3" style={{ fontSize: '0.8rem' }}>
                      Review
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 text-muted small">
                <i className="bi bi-check2-all text-success display-6 d-block mb-2"></i>
                All submitted job listings have been reviewed and approved!
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card p-4 border rounded-3 bg-white shadow-xs h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark mb-0">Recent Admin Audit Activity</h5>
              <Link to="/admin/audit-logs" className="small text-primary text-decoration-none fw-semibold">
                View Full Audit Log &rarr;
              </Link>
            </div>

            <div className="d-flex flex-column gap-3">
              {auditLogs.slice(0, 4).map(log => (
                <div key={log.id} className="p-3 bg-light rounded-3 border small">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="badge bg-dark text-white" style={{ fontSize: '0.7rem' }}>{log.action}</span>
                    <span className="text-muted" style={{ fontSize: '0.75rem' }}>{log.timestamp.split('T')[0]}</span>
                  </div>
                  <div className="fw-semibold text-dark mb-1">{log.entityName}</div>
                  <p className="text-secondary mb-0" style={{ fontSize: '0.8rem' }}>{log.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
