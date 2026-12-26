import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { ConfirmationModal } from '../../components/common/ConfirmationModal.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const ApplicationTrackingPage = () => {
  const { user } = useAuth();
  const { applications, updateApplicationStatus } = useJobs();
  const { showToast } = useNotifications();
  const [searchParams, setSearchParams] = useSearchParams();

  const myApplications = applications.filter(
    a => a.candidateEmail === user?.email || a.candidateId === user?.id
  );

  const selectedAppId = searchParams.get('appId') || (myApplications[0] ? myApplications[0].id : null);
  const currentApp = applications.find(a => a.id === selectedAppId);

  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  const handleWithdraw = () => {
    if (!currentApp) return;
    updateApplicationStatus(currentApp.id, 'Withdrawn', 'Candidate withdrew application from tracking dashboard');
    setShowWithdrawModal(false);
    showToast('Your application has been withdrawn.', 'info', 'Application Withdrawn');
  };

  const steps = [
    { key: 'Applied', label: '1. Applied' },
    { key: 'Under Review', label: '2. Under Review' },
    { key: 'Shortlisted', label: '3. Shortlisted' },
    { key: 'Interview Scheduled', label: '4. Interview' },
    { key: 'Offered', label: '5. Offer' }
  ];

  const getStepStatus = (stepKey, currentStatus) => {
    if (currentStatus === 'Rejected') return 'rejected';
    if (currentStatus === 'Withdrawn') return 'withdrawn';

    const order = ['Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Offered'];
    const currentIndex = order.indexOf(currentStatus);
    const stepIndex = order.indexOf(stepKey);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'pending';
  };

  return (
    <div className="application-tracking-page py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Application Status Tracking</h3>
          <p className="text-muted small mb-0">Follow real-time recruitment progression and interview timelines</p>
        </div>
        <Link to="/seeker/applied-jobs" className="btn btn-outline-secondary btn-sm">
          &larr; All Applications
        </Link>
      </div>

      {/* Application Selector Dropdown if multiple */}
      {myApplications.length > 1 && (
        <div className="bg-white p-3 rounded-3 border mb-4 d-flex align-items-center gap-3">
          <label className="fw-bold small text-dark mb-0 flex-shrink-0">Select Application:</label>
          <select
            className="form-select form-select-sm"
            value={selectedAppId || ''}
            onChange={(e) => setSearchParams({ appId: e.target.value })}
          >
            {myApplications.map(app => (
              <option key={app.id} value={app.id}>
                {app.jobTitle} - {app.companyName} ({app.status})
              </option>
            ))}
          </select>
        </div>
      )}

      {currentApp ? (
        <div className="row g-4">
          <div className="col-lg-8">
            {/* Header Card */}
            <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
                <div className="d-flex gap-3 align-items-center">
                  <div
                    className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                    style={{ width: '48px', height: '48px', backgroundColor: currentApp.companyLogoBg || 'var(--yjk-primary)', fontSize: '1.1rem' }}
                  >
                    {currentApp.companyLogo || 'CO'}
                  </div>
                  <div>
                    <h4 className="fw-bold text-dark mb-0">{currentApp.jobTitle}</h4>
                    <span className="text-primary fw-semibold small">{currentApp.companyName}</span>
                    <span className="text-muted small ms-2">&bull; Applied on {currentApp.appliedDate}</span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <StatusBadge status={currentApp.status} />
                  {currentApp.status !== 'Withdrawn' && currentApp.status !== 'Rejected' && (
                    <button
                      onClick={() => setShowWithdrawModal(true)}
                      className="btn btn-outline-danger btn-sm py-1 px-2"
                      style={{ fontSize: '0.75rem' }}
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>

              {/* Status Visual Stepper */}
              <div className="pt-4 border-top">
                <h6 className="fw-bold text-dark small text-uppercase mb-3">Application Pipeline Stages</h6>
                <div className="timeline-stepper">
                  {steps.map((st, idx) => {
                    const stepState = getStepStatus(st.key, currentApp.status);
                    return (
                      <div
                        key={st.key}
                        className={`timeline-step ${stepState}`}
                      >
                        <div className="timeline-node">
                          {stepState === 'completed' ? (
                            <i className="bi bi-check-lg"></i>
                          ) : (
                            idx + 1
                          )}
                        </div>
                        <div className="timeline-label">{st.label}</div>
                      </div>
                    );
                  })}
                </div>

                {currentApp.status === 'Rejected' && (
                  <div className="alert alert-danger py-2 px-3 small mt-2 mb-0">
                    <i className="bi bi-x-circle-fill me-2"></i>
                    Your application was not selected to advance for this opening. You may explore other matching roles.
                  </div>
                )}

                {currentApp.status === 'Withdrawn' && (
                  <div className="alert alert-secondary py-2 px-3 small mt-2 mb-0">
                    <i className="bi bi-dash-circle-fill me-2"></i>
                    This application was withdrawn by the candidate.
                  </div>
                )}
              </div>
            </div>

            {/* Timeline Milestones Log */}
            <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
              <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Status Activity Timeline</h5>
              <div className="d-flex flex-column gap-3">
                {currentApp.timeline?.map((ev, i) => (
                  <div key={i} className="d-flex align-items-start gap-3 p-3 bg-light rounded-3 border">
                    <div className="rounded p-2 bg-white text-primary border small shadow-xs">
                      <i className="bi bi-clock-history"></i>
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <strong className="text-dark small">{ev.status}</strong>
                        <span className="text-muted small">{ev.date}</span>
                      </div>
                      <p className="text-secondary small mb-0">{ev.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Candidate Cover Note */}
            {currentApp.coverNote && (
              <div className="bg-white p-4 rounded-3 border shadow-xs">
                <h6 className="fw-bold text-dark border-bottom pb-2 mb-2">Submitted Cover Note</h6>
                <p className="text-secondary small mb-0" style={{ lineHeight: 1.6 }}>
                  "{currentApp.coverNote}"
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Interview Information & Job Link */}
          <div className="col-lg-4">
            {/* Interview Card if scheduled */}
            {currentApp.interview ? (
              <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs border-primary">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold text-primary mb-0">
                    <i className="bi bi-calendar-check-fill me-1"></i> Confirmed Interview
                  </h6>
                  <span className="badge bg-primary text-white small">Action Needed</span>
                </div>

                <div className="p-3 bg-light rounded-3 border mb-3 small">
                  <div className="mb-2">
                    <span className="text-muted d-block">Scheduled Date:</span>
                    <strong className="text-dark">{currentApp.interview.date} at {currentApp.interview.time}</strong>
                  </div>
                  <div className="mb-2">
                    <span className="text-muted d-block">Interview Format:</span>
                    <strong className="text-dark">{currentApp.interview.mode}</strong>
                  </div>
                  <div className="mb-2">
                    <span className="text-muted d-block">Interviewer:</span>
                    <span className="text-dark">{currentApp.interview.interviewer}</span>
                  </div>
                  {currentApp.interview.notes && (
                    <div>
                      <span className="text-muted d-block">Preparation Guidance:</span>
                      <span className="text-secondary">{currentApp.interview.notes}</span>
                    </div>
                  )}
                </div>

                {currentApp.interview.meetingLink && (
                  <a
                    href={currentApp.interview.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-yjk-primary btn-sm w-100"
                  >
                    Join Video Conference &rarr;
                  </a>
                )}
              </div>
            ) : (
              <div className="bg-white p-4 rounded-3 border mb-4 text-center">
                <i className="bi bi-calendar3 text-muted display-6 d-block mb-2"></i>
                <h6 className="fw-bold text-dark mb-1">Interview Round</h6>
                <p className="text-muted small mb-0">
                  {currentApp.status === 'Applied' || currentApp.status === 'Under Review'
                    ? 'Screening is currently underway. You will be notified when an interview round is initiated.'
                    : 'No active interview loop for this status.'}
                </p>
              </div>
            )}

            {/* Attached Resume */}
            <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
              <h6 className="fw-bold text-dark mb-2">Attached Resume</h6>
              <div className="d-flex align-items-center gap-2 small text-secondary p-2 bg-light rounded border">
                <i className="bi bi-file-earmark-pdf-fill text-danger fs-5"></i>
                <span className="text-truncate">{currentApp.resumeName}</span>
              </div>
            </div>

            {/* Job Details Quick Link */}
            <div className="bg-white p-4 rounded-3 border shadow-xs">
              <h6 className="fw-bold text-dark mb-2">Original Job Listing</h6>
              <p className="small text-muted mb-3">Review original requirements and perks</p>
              <Link to={`/jobs/${currentApp.jobId}`} className="btn btn-yjk-outline-primary btn-sm w-100">
                View Job Description
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <EmptyState
          icon="bi-kanban"
          title="No applications to track"
          message="You have not submitted any applications yet."
          actionText="Find Jobs to Apply"
          onAction={() => window.location.href = '/jobs'}
        />
      )}

      {/* Confirmation Modal for Withdrawing */}
      <ConfirmationModal
        show={showWithdrawModal}
        title="Withdraw Application"
        message="Are you sure you want to withdraw your application for this position? The hiring team will be informed that you are no longer participating in this recruitment cycle."
        confirmText="Confirm Withdrawal"
        confirmVariant="danger"
        onConfirm={handleWithdraw}
        onCancel={() => setShowWithdrawModal(false)}
      />
    </div>
  );
};
