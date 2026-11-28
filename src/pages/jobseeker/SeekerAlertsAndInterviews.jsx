import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { LOCATIONS } from '../../data/categoriesSkillsData.js';
import { JobCard } from '../../components/jobs/JobCard.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const JobAlertsPage = () => {
  const { alerts, addAlert, deleteAlert } = useJobs();
  const { showToast } = useNotifications();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('Bangalore, India');
  const [frequency, setFrequency] = useState('Daily');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title || !keyword) {
      showToast('Please enter alert title and keyword', 'warning');
      return;
    }
    addAlert({ title, keyword, location, frequency });
    setShowModal(false);
    setTitle('');
    setKeyword('');
    showToast('New job alert configured successfully!', 'success', 'Alert Created');
  };

  return (
    <div className="job-alerts-page py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Job Search Alerts ({alerts.length})</h3>
          <p className="text-muted small mb-0">Receive automated notifications when new positions match your criteria</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-yjk-primary btn-sm">
          <i className="bi bi-bell-plus me-1"></i> Create Alert
        </button>
      </div>

      <div className="card p-4 border rounded-3 bg-white shadow-xs">
        {alerts.length > 0 ? (
          <div className="d-flex flex-column gap-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <h6 className="fw-bold text-dark mb-0">{alert.title}</h6>
                    <span className="badge bg-teal-subtle text-teal border small">{alert.frequency} Digest</span>
                  </div>
                  <div className="small text-muted">
                    <span className="me-3"><i className="bi bi-tag me-1"></i> Keyword: <strong>{alert.keyword}</strong></span>
                    <span><i className="bi bi-geo-alt me-1"></i> {alert.location}</span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <Link to={`/jobs?keyword=${encodeURIComponent(alert.keyword)}&location=${encodeURIComponent(alert.location)}`} className="btn btn-outline-primary btn-sm">
                    View Matches &rarr;
                  </Link>
                  <button onClick={() => deleteAlert(alert.id)} className="btn btn-outline-danger btn-sm p-1 px-2" title="Delete alert">
                    <i className="bi bi-trash3"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon="bi-bell-slash"
            title="No alerts configured"
            message="Configure a job alert to be notified automatically when new matching vacancies are published."
            actionText="Create First Alert"
            onAction={() => setShowModal(true)}
          />
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <>
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15,23,42,0.6)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header border-bottom">
                  <h5 className="modal-title fw-bold fs-6">Create Job Alert</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <form onSubmit={handleCreate}>
                  <div className="modal-body p-4">
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Alert Title</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. Senior Frontend React in Bangalore"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Keywords / Skills</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. React, TypeScript, Redux"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Target Location</label>
                      <select
                        className="form-select"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      >
                        {LOCATIONS.map(loc => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Delivery Frequency</label>
                      <select
                        className="form-select"
                        value={frequency}
                        onChange={(e) => setFrequency(e.target.value)}
                      >
                        <option value="Daily">Daily Digest</option>
                        <option value="Weekly">Weekly Summary</option>
                        <option value="Instant">Instant Notification</option>
                      </select>
                    </div>
                  </div>
                  <div className="modal-footer border-top bg-light">
                    <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setShowModal(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-yjk-primary btn-sm">
                      Save Alert
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show" style={{ zIndex: 1055, opacity: 0.5 }}></div>
        </>
      )}
    </div>
  );
};

export const RecommendedJobsPage = () => {
  const { user } = useAuth();
  const { jobs, candidates } = useJobs();

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];
  const candidateSkills = candidate.skills || ['React.js', 'Node.js'];

  const matchedJobs = jobs.filter(j =>
    j.status === 'Active' && j.skills?.some(s => candidateSkills.includes(s))
  );

  return (
    <div className="recommended-jobs-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Recommended for You ({matchedJobs.length})</h3>
        <p className="text-muted small mb-0">
          Curated opportunities matching your technical skills: <strong>{candidateSkills.slice(0, 5).join(', ')}</strong>
        </p>
      </div>

      {matchedJobs.length > 0 ? (
        <div>
          {matchedJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="bi-stars"
          title="No personalized matches found"
          message="Update your skills and preferences to receive curated job suggestions."
          actionText="Update Skills"
          onAction={() => window.location.href = '/seeker/skills-education'}
        />
      )}
    </div>
  );
};

export const InterviewSchedulePage = () => {
  const { user } = useAuth();
  const { applications } = useJobs();

  const myInterviews = applications.filter(
    a => (a.candidateEmail === user?.email || a.candidateId === user?.id) && a.interview
  );

  return (
    <div className="interview-schedule-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Interview Schedule ({myInterviews.length})</h3>
        <p className="text-muted small mb-0">Track upcoming technical evaluations, case studies, and partner discussions</p>
      </div>

      {myInterviews.length > 0 ? (
        <div className="row g-4">
          {myInterviews.map((app) => (
            <div key={app.id} className="col-lg-6">
              <div className="card p-4 border rounded-3 bg-white shadow-xs h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className="badge bg-primary text-white">
                      <i className="bi bi-calendar-event me-1"></i> {app.interview.date} &bull; {app.interview.time}
                    </span>
                    <span className="badge bg-teal-subtle text-teal border small">
                      {app.interview.mode}
                    </span>
                  </div>

                  <h5 className="fw-bold text-dark mb-1">{app.jobTitle}</h5>
                  <div className="text-secondary fw-semibold small mb-3">
                    <i className="bi bi-building me-1"></i> {app.companyName}
                  </div>

                  <div className="p-3 bg-light rounded-3 border mb-3 small">
                    <div className="mb-2">
                      <span className="text-muted d-block">Interviewer:</span>
                      <strong>{app.interview.interviewer}</strong>
                    </div>
                    {app.interview.notes && (
                      <div>
                        <span className="text-muted d-block">Notes:</span>
                        <span className="text-secondary">{app.interview.notes}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex gap-2 pt-2 border-top">
                  {app.interview.meetingLink && (
                    <a
                      href={app.interview.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-yjk-primary btn-sm flex-fill"
                    >
                      <i className="bi bi-camera-video me-1"></i> Join Call
                    </a>
                  )}
                  <Link to={`/seeker/tracking?appId=${app.id}`} className="btn btn-outline-secondary btn-sm">
                    View Timeline
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="bi-calendar-x"
          title="No interviews currently scheduled"
          message="When hiring managers shortlist your profile and propose an interview loop, details and video links will appear here."
          actionText="Check Applied Jobs"
          onAction={() => window.location.href = '/seeker/applied-jobs'}
        />
      )}
    </div>
  );
};
