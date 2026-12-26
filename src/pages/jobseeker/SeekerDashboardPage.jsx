import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { JobCard } from '../../components/jobs/JobCard.jsx';
import { formatSalaryRange, formatExperience } from '../../utils/formatters.js';

export const SeekerDashboardPage = () => {
  const { user } = useAuth();
  const { jobs, applications, savedJobIds, candidates } = useJobs();

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];

  // User's applications
  const myApplications = applications.filter(
    a => a.candidateEmail === user?.email || a.candidateId === user?.id
  );

  const shortlistedCount = myApplications.filter(a => a.status === 'Shortlisted' || a.status === 'Interview Scheduled' || a.status === 'Offered').length;
  const interviewCount = myApplications.filter(a => a.status === 'Interview Scheduled').length;
  const savedCount = savedJobIds.length;

  // Recommended jobs based on candidate skills
  const candidateSkills = candidate?.skills || ['React.js', 'Node.js'];
  const recommendedJobs = jobs
    .filter(j => j.status === 'Active' && j.skills?.some(s => candidateSkills.includes(s)))
    .slice(0, 3);

  // Upcoming interviews
  const upcomingInterviews = myApplications.filter(a => a.interview && a.status === 'Interview Scheduled');

  return (
    <div className="seeker-dashboard">
      {/* Welcome Banner */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">
            Welcome back, {user?.fullName || candidate.fullName}! 👋
          </h2>
          <p className="text-muted small mb-0">
            {candidate.professionalHeadline} &bull; <span className="text-secondary">{candidate.currentLocation}</span>
          </p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/jobs" className="btn btn-yjk-primary btn-sm">
            <i className="bi bi-search me-1"></i> Search Openings
          </Link>
          <Link to="/seeker/edit-profile" className="btn btn-yjk-outline-primary btn-sm">
            <i className="bi bi-pencil me-1"></i> Edit Profile
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="row g-3 mb-4">
        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Total Applications</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">{myApplications.length}</h3>
              <span className="text-muted small">Submitted roles</span>
            </div>
            <div className="metric-icon-wrap bg-primary-subtle-custom text-primary">
              <i className="bi bi-send-check-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Shortlisted</span>
              <h3 className="fw-bold text-teal mt-1 mb-0">{shortlistedCount}</h3>
              <span className="text-muted small">Recruiter interest</span>
            </div>
            <div className="metric-icon-wrap bg-teal-subtle text-teal">
              <i className="bi bi-star-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Upcoming Interviews</span>
              <h3 className="fw-bold text-primary mt-1 mb-0">{interviewCount}</h3>
              <span className="text-muted small">Confirmed loops</span>
            </div>
            <div className="metric-icon-wrap bg-primary-subtle text-primary">
              <i className="bi bi-calendar-event-fill"></i>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="metric-card">
            <div>
              <span className="text-muted small fw-semibold">Saved Jobs</span>
              <h3 className="fw-bold text-danger mt-1 mb-0">{savedCount}</h3>
              <span className="text-muted small">Bookmarked</span>
            </div>
            <div className="metric-icon-wrap bg-danger-subtle text-danger">
              <i className="bi bi-bookmark-heart-fill"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Two Columns: Left Activity + Right Profile meter & Interviews */}
      <div className="row g-4">
        {/* Left Column: Applications & Recommendations */}
        <div className="col-lg-8">
          {/* Recent Applications Card */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark mb-0">Recent Applications</h5>
              <Link to="/seeker/applied-jobs" className="text-primary fw-semibold small text-decoration-none">
                View All ({myApplications.length}) &rarr;
              </Link>
            </div>

            {myApplications.length > 0 ? (
              <div className="table-responsive">
                <table className="table yjk-table align-middle">
                  <thead>
                    <tr>
                      <th>Job Position</th>
                      <th>Company</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myApplications.slice(0, 4).map((app) => (
                      <tr key={app.id}>
                        <td>
                          <div className="fw-bold text-dark small">{app.jobTitle}</div>
                          <span className="text-muted small" style={{ fontSize: '0.75rem' }}>ID: {app.id}</span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <span
                              className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                              style={{ width: '26px', height: '26px', backgroundColor: app.companyLogoBg || 'var(--yjk-primary)', fontSize: '0.7rem' }}
                            >
                              {app.companyLogo || 'CO'}
                            </span>
                            <span className="small text-dark fw-semibold">{app.companyName}</span>
                          </div>
                        </td>
                        <td className="small text-muted">{app.appliedDate}</td>
                        <td>
                          <StatusBadge status={app.status} />
                        </td>
                        <td>
                          <Link to={`/seeker/tracking?appId=${app.id}`} className="btn btn-outline-secondary btn-sm py-1 px-2" style={{ fontSize: '0.75rem' }}>
                            Track
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-4 text-muted small">
                You haven't submitted any job applications yet.{' '}
                <Link to="/jobs" className="text-primary fw-semibold">Browse jobs now</Link>.
              </div>
            )}
          </div>

          {/* Recommended Jobs */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="fw-bold text-dark mb-0">Recommended for Your Profile</h5>
                <span className="small text-muted">Matched against your top skills: {candidateSkills.slice(0, 4).join(', ')}</span>
              </div>
              <Link to="/seeker/recommended" className="text-primary fw-semibold small text-decoration-none">
                See More &rarr;
              </Link>
            </div>

            <div>
              {recommendedJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Profile Strength & Upcoming Interviews */}
        <div className="col-lg-4">
          {/* Profile Strength Meter */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <h6 className="fw-bold text-dark mb-3">Profile Completion</h6>
            <div className="d-flex justify-content-between align-items-center mb-1 small">
              <span className="text-muted">Profile Strength</span>
              <strong className="text-teal">{candidate.profileCompletion}% Complete</strong>
            </div>
            <div className="progress mb-3" style={{ height: '8px' }}>
              <div
                className="progress-bar"
                style={{ width: `${candidate.profileCompletion}%`, backgroundColor: 'var(--yjk-secondary)' }}
                role="progressbar"
              ></div>
            </div>

            <p className="small text-muted mb-3" style={{ lineHeight: 1.5 }}>
              Profiles with 90%+ completion receive 3x more interview requests from recruiters.
            </p>

            <div className="small border-top pt-3">
              <div className="d-flex align-items-center gap-2 mb-2 text-success">
                <i className="bi bi-check-circle-fill"></i> Resume uploaded ({candidate.resumeName})
              </div>
              <div className="d-flex align-items-center gap-2 mb-2 text-success">
                <i className="bi bi-check-circle-fill"></i> Core skills verified ({candidate.skills?.length} skills)
              </div>
              <div className="d-flex align-items-center gap-2 mb-2 text-success">
                <i className="bi bi-check-circle-fill"></i> Education details added
              </div>
              <div className="d-flex align-items-center gap-2 text-secondary">
                <i className="bi bi-circle text-muted"></i> Add video introduction (optional)
              </div>
            </div>

            <Link to="/seeker/edit-profile" className="btn btn-yjk-outline-primary btn-sm w-100 mt-3">
              Complete Profile
            </Link>
          </div>

          {/* Upcoming Interview Widget */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold text-dark mb-0">Upcoming Interview</h6>
              <Link to="/seeker/interviews" className="small text-primary text-decoration-none">
                Calendar
              </Link>
            </div>

            {upcomingInterviews.length > 0 ? (
              upcomingInterviews.slice(0, 1).map((app) => (
                <div key={app.id} className="p-3 bg-light rounded-3 border">
                  <div className="badge bg-primary text-white mb-2 small">
                    {app.interview.date} at {app.interview.time}
                  </div>
                  <h6 className="fw-bold text-dark mb-1">{app.jobTitle}</h6>
                  <span className="small text-muted d-block mb-2">{app.companyName}</span>
                  <div className="small text-secondary mb-3">
                    <i className="bi bi-camera-video me-1 text-primary"></i> {app.interview.mode}
                  </div>
                  <a
                    href={app.interview.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-yjk-primary btn-sm w-100"
                  >
                    Join Meeting Link
                  </a>
                </div>
              ))
            ) : (
              <div className="text-center py-3 text-muted small">
                <i className="bi bi-calendar-check text-muted display-6 d-block mb-2"></i>
                No interviews scheduled yet.
              </div>
            )}
          </div>

          {/* Resume Quick Access */}
          <div className="bg-white p-4 rounded-3 border shadow-xs">
            <h6 className="fw-bold text-dark mb-2">Active Resume</h6>
            <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3 border mb-3">
              <div className="rounded p-2 text-danger bg-danger-subtle fs-4">
                <i className="bi bi-file-earmark-pdf-fill"></i>
              </div>
              <div className="overflow-hidden">
                <div className="fw-semibold text-dark small text-truncate">{candidate.resumeName}</div>
                <div className="text-muted small">{candidate.resumeSize} &bull; {candidate.resumeUpdated}</div>
              </div>
            </div>
            <Link to="/seeker/resume" className="btn btn-outline-secondary btn-sm w-100">
              Manage Resume & Uploads
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
