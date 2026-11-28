import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';

export const RecruiterDashboardPage = () => {
  const { user } = useAuth();
  const { jobs, applications } = useJobs();

  const recruiterId = user?.id || 'rec-1';
  const myJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);
  const activeJobs = myJobs.filter(j => j.status === 'Active');

  // Applicants for this recruiter's jobs
  const myApplicants = applications.filter(a =>
    a.recruiterId === recruiterId || myJobs.some(j => j.id === a.jobId)
  );

  const shortlisted = myApplicants.filter(a => a.status === 'Shortlisted' || a.status === 'Interview Scheduled');
  const interviews = myApplicants.filter(a => a.status === 'Interview Scheduled');

  return (
    <div className="recruiter-dashboard">
      {/* Top Banner */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">
            Talent Command Center 🎯
          </h2>
          <p className="text-muted small mb-0">
            {user?.companyName || 'TechNovus Solutions'} &bull; Managed by {user?.fullName || 'Suresh Kumar'}
          </p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/recruiter/post-job" className="btn btn-yjk-secondary btn-sm">
            <i className="bi bi-plus-circle me-1"></i> Post New Job
          </Link>
          <Link to="/recruiter/manage-jobs" className="btn btn-yjk-outline-primary btn-sm">
            <i className="bi bi-briefcase me-1"></i> Manage Postings
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="row g-3 mb-4">
        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Total Jobs Posted</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">{myJobs.length}</h3>
              <span className="text-success small fw-semibold">{activeJobs.length} Live Openings</span>
            </div>
            <div className="metric-icon-wrap bg-primary-subtle-custom text-primary">
              <i className="bi bi-briefcase-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Total Applicants</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">{myApplicants.length}</h3>
              <span className="text-muted small">Submitted profiles</span>
            </div>
            <div className="metric-icon-wrap bg-teal-subtle text-teal">
              <i className="bi bi-people-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Shortlisted Candidates</span>
              <h3 className="fw-bold text-teal mt-1 mb-0">{shortlisted.length}</h3>
              <span className="text-muted small">In active consideration</span>
            </div>
            <div className="metric-icon-wrap bg-teal-subtle text-teal">
              <i className="bi bi-star-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Interviews Scheduled</span>
              <h3 className="fw-bold text-primary mt-1 mb-0">{interviews.length}</h3>
              <span className="text-muted small">Confirmed loops</span>
            </div>
            <div className="metric-icon-wrap bg-primary-subtle text-primary">
              <i className="bi bi-calendar-check-fill"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: Recent Applicants Table & Quick Actions */}
      <div className="row g-4">
        <div className="col-lg-8">
          {/* Recent Applicants */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="fw-bold text-dark mb-0">Recent Candidate Applications</h5>
                <span className="small text-muted">Latest submissions awaiting recruiter evaluation</span>
              </div>
              <Link to="/recruiter/applicants" className="text-primary fw-semibold small text-decoration-none">
                View All ({myApplicants.length}) &rarr;
              </Link>
            </div>

            <div className="table-responsive">
              <table className="table yjk-table align-middle">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Applied Role</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {myApplicants.slice(0, 6).map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="fw-bold text-dark small">{app.candidateName}</div>
                        <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                          {app.candidateLocation} &bull; {app.candidateExperience} yrs exp
                        </span>
                      </td>
                      <td>
                        <span className="text-secondary small fw-semibold">{app.jobTitle}</span>
                      </td>
                      <td className="small text-muted">{app.appliedDate}</td>
                      <td>
                        <StatusBadge status={app.status} />
                      </td>
                      <td>
                        <Link to={`/recruiter/applicants?candidateId=${app.candidateId}&appId=${app.id}`} className="btn btn-yjk-outline-primary btn-sm py-1 px-2" style={{ fontSize: '0.75rem' }}>
                          Review
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Active Job Postings & Shortcuts */}
        <div className="col-lg-4">
          {/* Active Jobs Widget */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold text-dark mb-0">Active Job Postings</h6>
              <Link to="/recruiter/manage-jobs" className="small text-primary text-decoration-none">
                Manage
              </Link>
            </div>

            <div className="d-flex flex-column gap-3">
              {activeJobs.slice(0, 4).map((j) => (
                <div key={j.id} className="p-3 bg-light rounded-3 border">
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <h6 className="fw-bold text-dark mb-0 small text-truncate" style={{ maxWidth: '210px' }}>
                      {j.title}
                    </h6>
                    <span className="badge bg-success small" style={{ fontSize: '0.65rem' }}>LIVE</span>
                  </div>
                  <div className="small text-muted mb-2">
                    {j.location} &bull; {j.openings || 1} Openings
                  </div>
                  <div className="d-flex justify-content-between align-items-center pt-2 border-top small">
                    <span className="text-teal fw-semibold">
                      {myApplicants.filter(a => a.jobId === j.id).length} Applicants
                    </span>
                    <Link to={`/recruiter/applicants?jobId=${j.id}`} className="text-primary text-decoration-none fw-semibold">
                      View Pipeline &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/recruiter/post-job" className="btn btn-yjk-secondary btn-sm w-100 mt-3">
              <i className="bi bi-plus-lg me-1"></i> Create Another Listing
            </Link>
          </div>

          {/* Quick Shortcuts */}
          <div className="card p-4 border rounded-3 bg-white shadow-xs">
            <h6 className="fw-bold text-dark mb-3">Recruitment Shortcuts</h6>
            <div className="d-flex flex-column gap-2 small">
              <Link to="/recruiter/schedule-interview" className="d-flex align-items-center gap-2 p-2 bg-light rounded text-decoration-none text-dark">
                <i className="bi bi-calendar-plus text-primary"></i>
                <span>Schedule New Candidate Interview</span>
              </Link>
              <Link to="/recruiter/interviews" className="d-flex align-items-center gap-2 p-2 bg-light rounded text-decoration-none text-dark">
                <i className="bi bi-calendar-week text-teal"></i>
                <span>View Full Interview Calendar</span>
              </Link>
              <Link to="/recruiter/company-profile" className="d-flex align-items-center gap-2 p-2 bg-light rounded text-decoration-none text-dark">
                <i className="bi bi-building text-secondary"></i>
                <span>Edit Company Employer Branding</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
