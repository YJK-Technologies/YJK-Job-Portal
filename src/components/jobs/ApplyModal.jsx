import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';

export const ApplyModal = ({ job, show, onClose, onApplied }) => {
  const { user } = useAuth();
  const { candidates, applyToJob } = useJobs();
  const { showToast } = useNotifications();

  const [coverNote, setCoverNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!show || !job) return null;

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 400));
    const result = applyToJob(job.id, coverNote);
    setSubmitting(false);

    if (result.success) {
      showToast(`Successfully applied to ${job.title} at ${job.companyName}!`, 'success', 'Application Submitted');
      if (onApplied) onApplied(result.application);
      onClose();
    } else {
      showToast(result.message || 'Failed to submit application', 'danger', 'Error');
    }
  };

  return (
    <>
      <div
        className="modal show d-block"
        tabIndex="-1"
        style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', zIndex: 1060 }}
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow-lg" style={{ borderRadius: 'var(--yjk-radius-lg)' }}>
            <div className="modal-header border-bottom py-3">
              <div>
                <h5 className="modal-title fw-bold text-dark fs-6">
                  Apply for Position
                </h5>
                <p className="text-muted small mb-0">
                  {job.title} &bull; <span className="fw-semibold text-primary">{job.companyName}</span>
                </p>
              </div>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body p-4">
                {/* Applicant Summary */}
                <div className="bg-light p-3 rounded-3 border mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="small text-muted text-uppercase fw-bold">Candidate Contact Info</span>
                    <span className="badge bg-success-subtle text-success small">Demo Profile Synced</span>
                  </div>
                  <div className="row g-2 small">
                    <div className="col-sm-6">
                      <span className="text-muted">Full Name:</span> <strong className="text-dark">{user?.fullName || candidate.fullName}</strong>
                    </div>
                    <div className="col-sm-6">
                      <span className="text-muted">Email:</span> <strong className="text-dark">{user?.email || candidate.email}</strong>
                    </div>
                    <div className="col-sm-6">
                      <span className="text-muted">Phone:</span> <strong className="text-dark">{candidate.phone}</strong>
                    </div>
                    <div className="col-sm-6">
                      <span className="text-muted">Location:</span> <strong className="text-dark">{candidate.currentLocation}</strong>
                    </div>
                  </div>
                </div>

                {/* Resume Section */}
                <div className="mb-4">
                  <label className="form-label fw-bold small text-dark d-flex justify-content-between align-items-center">
                    <span>Attached Resume</span>
                    <span className="text-muted fw-normal" style={{ fontSize: '0.75rem' }}>Updated {candidate.resumeUpdated}</span>
                  </label>
                  <div className="d-flex align-items-center justify-content-between p-3 border rounded-3 bg-white">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="rounded p-2 text-danger bg-danger-subtle d-flex align-items-center justify-content-center"
                        style={{ width: '40px', height: '40px', fontSize: '1.2rem' }}
                      >
                        <i className="bi bi-file-earmark-pdf-fill"></i>
                      </div>
                      <div>
                        <div className="fw-semibold text-dark small">{candidate.resumeName}</div>
                        <div className="text-muted small">{candidate.resumeSize} &bull; PDF Document</div>
                      </div>
                    </div>
                    <span className="badge bg-primary-subtle text-primary small">Default Resume</span>
                  </div>
                </div>

                {/* Cover Note */}
                <div className="mb-3">
                  <label htmlFor="coverNote" className="form-label fw-bold small text-dark">
                    Cover Letter / Why are you a good fit? (Optional)
                  </label>
                  <textarea
                    id="coverNote"
                    className="form-control"
                    rows="4"
                    placeholder="Highlight your relevant experience, technical achievements, and motivation for this role..."
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                  ></textarea>
                  <div className="form-text small text-muted">
                    Recruiters appreciate concise summaries quantifying your impact with key skills: {job.skills?.slice(0, 4).join(', ')}.
                  </div>
                </div>
              </div>

              <div className="modal-footer border-top bg-light rounded-bottom py-3">
                <button type="button" className="btn btn-outline-secondary btn-sm px-3" onClick={onClose} disabled={submitting}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-yjk-primary btn-sm px-4 fw-semibold" disabled={submitting}>
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send-fill me-1"></i> Submit Application
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ zIndex: 1055, opacity: 0.5 }}></div>
    </>
  );
};
