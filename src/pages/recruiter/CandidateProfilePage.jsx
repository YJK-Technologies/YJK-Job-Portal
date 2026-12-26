import React, { useState } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';

export const CandidateProfilePage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { candidates, applications, updateApplicationStatus } = useJobs();
  const { showToast } = useNotifications();

  const appId = searchParams.get('appId');
  const candidate = candidates.find(c => c.id === id) || candidates[0];
  const application = appId ? applications.find(a => a.id === appId) : applications.find(a => a.candidateId === candidate.id);

  const [notes, setNotes] = useState(application?.internalNotes || '');
  const [savingNotes, setSavingNotes] = useState(false);

  const handleUpdateStatus = (newStatus) => {
    if (!application) return;
    updateApplicationStatus(application.id, newStatus, `Status updated to ${newStatus} by recruiter`);
    showToast(`Candidate status updated to ${newStatus}.`, 'success');
  };

  const handleSaveNotes = () => {
    if (!application) return;
    setSavingNotes(true);
    updateApplicationStatus(application.id, application.status, notes);
    setSavingNotes(false);
    showToast('Internal evaluation note saved.', 'info');
  };

  return (
    <div className="candidate-profile-page py-2">
      {/* Top Bar */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <Link to="/recruiter/applicants" className="btn btn-outline-secondary btn-sm">
          &larr; Back to Pipeline
        </Link>
        <div className="d-flex gap-2">
          {application && (
            <>
              <button
                onClick={() => handleUpdateStatus('Shortlisted')}
                className="btn btn-outline-success btn-sm"
              >
                <i className="bi bi-star me-1"></i> Shortlist Candidate
              </button>
              <Link
                to={`/recruiter/schedule-interview?candidateId=${candidate.id}&jobId=${application.jobId}&appId=${application.id}`}
                className="btn btn-yjk-secondary btn-sm"
              >
                <i className="bi bi-calendar-plus me-1"></i> Schedule Interview
              </Link>
              <button
                onClick={() => handleUpdateStatus('Rejected')}
                className="btn btn-outline-danger btn-sm"
              >
                <i className="bi bi-x-circle me-1"></i> Reject
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Candidate Card */}
      <div className="card p-4 p-md-5 border rounded-3 bg-white mb-4 shadow-xs">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
          <div className="d-flex gap-4 align-items-start">
            <div
              className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0 shadow-sm"
              style={{ width: '72px', height: '72px', backgroundColor: candidate.avatarBg || 'var(--yjk-primary)', fontSize: '1.8rem' }}
            >
              {candidate.avatar || 'CD'}
            </div>
            <div>
              <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                <h3 className="fw-bold text-dark mb-0">{candidate.fullName}</h3>
                {application && <StatusBadge status={application.status} />}
              </div>
              <p className="text-secondary fw-semibold mb-2">{candidate.professionalHeadline}</p>
              <div className="d-flex align-items-center gap-3 text-muted small flex-wrap">
                <span><i className="bi bi-geo-alt me-1 text-primary"></i> {candidate.currentLocation}</span>
                <span><i className="bi bi-envelope me-1 text-teal"></i> {candidate.email}</span>
                <span><i className="bi bi-telephone me-1 text-success"></i> {candidate.phone}</span>
                <span><i className="bi bi-briefcase me-1 text-secondary"></i> {candidate.totalExperience} Years Exp</span>
              </div>
            </div>
          </div>

          <div className="text-end">
            <div className="text-muted small">Application Reference:</div>
            <strong className="text-dark">{application ? application.id : 'Direct Sourced'}</strong>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Summary, Skills, History, Education */}
        <div className="col-lg-8">
          {/* Summary */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Professional Summary</h5>
            <p className="text-secondary small" style={{ lineHeight: 1.7, fontSize: '0.925rem' }}>
              {candidate.profileSummary}
            </p>
          </div>

          {/* Core Skills */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Technical Competencies</h5>
            <div className="d-flex flex-wrap gap-2">
              {candidate.skills?.map((s, idx) => (
                <span key={idx} className="badge bg-light text-dark border py-2 px-3 fw-medium" style={{ fontSize: '0.85rem' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Employment History */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Employment Experience</h5>
            {candidate.employmentHistory?.map((exp, i) => (
              <div key={i} className="p-3 bg-light rounded-3 border mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <h6 className="fw-bold text-dark mb-0">{exp.role}</h6>
                  <span className="badge bg-white text-dark border small">{exp.duration}</span>
                </div>
                <div className="text-primary small fw-semibold mb-2">{exp.company}</div>
                <p className="text-secondary small mb-0" style={{ lineHeight: 1.6 }}>{exp.description}</p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Education</h5>
            {candidate.education?.map((ed, i) => (
              <div key={i} className="p-3 bg-light rounded-3 border mb-2 small">
                <strong className="text-dark d-block">{ed.degree}</strong>
                <span className="text-secondary">{ed.institution} &bull; {ed.year}</span>
                <span className="text-muted d-block mt-1">Grade: {ed.grade}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Compensation, Resume, Internal Notes */}
        <div className="col-lg-4">
          {/* Resume Preview */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h6 className="fw-bold text-dark border-bottom pb-2 mb-3">Candidate Resume</h6>
            <div className="p-3 bg-light rounded-3 border mb-3">
              <div className="d-flex align-items-center gap-2 mb-1">
                <i className="bi bi-file-earmark-pdf-fill text-danger fs-4"></i>
                <span className="fw-bold text-dark small text-truncate">{candidate.resumeName}</span>
              </div>
              <span className="text-muted small">{candidate.resumeSize} &bull; Updated {candidate.resumeUpdated}</span>
            </div>
            <button
              onClick={() => showToast('Opening demo resume preview...', 'info')}
              className="btn btn-outline-primary btn-sm w-100"
            >
              <i className="bi bi-eye me-1"></i> Preview Resume Document
            </button>
          </div>

          {/* Compensation details */}
          <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
            <h6 className="fw-bold text-dark border-bottom pb-2 mb-3">Salary & Expectations</h6>
            <div className="small d-flex flex-column gap-2 text-secondary">
              <div className="d-flex justify-content-between">
                <span className="text-muted">Current CTC:</span>
                <strong>{candidate.currentSalary}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Expected CTC:</span>
                <strong className="text-success">{candidate.expectedSalary}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Current Employer:</span>
                <strong>{candidate.currentCompany}</strong>
              </div>
            </div>
          </div>

          {/* Internal Notes */}
          <div className="card p-4 border rounded-3 bg-white shadow-xs">
            <h6 className="fw-bold text-dark border-bottom pb-2 mb-3">Internal Evaluation Notes</h6>
            <textarea
              rows="4"
              className="form-control form-control-sm mb-3"
              placeholder="Add private evaluation notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
            <button
              onClick={handleSaveNotes}
              className="btn btn-yjk-primary btn-sm w-100"
              disabled={savingNotes}
            >
              Save Internal Notes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
