import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { ConfirmationModal } from '../../components/common/ConfirmationModal.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { formatSalaryRange } from '../../utils/formatters.js';

export const JobApprovalQueuePage = () => {
  const { jobs, approveJob, rejectJob } = useJobs();
  const { showToast } = useNotifications();

  const pendingJobs = jobs.filter(j => j.status === 'Pending Approval');

  const [previewJob, setPreviewJob] = useState(null);
  const [rejectModal, setRejectModal] = useState({ show: false, job: null, reason: '' });

  const handleApprove = (job) => {
    approveJob(job.id);
    showToast(`Job "${job.title}" has been approved and published live!`, 'success', 'Job Approved');
    if (previewJob?.id === job.id) setPreviewJob(null);
  };

  const handleConfirmReject = () => {
    if (!rejectModal.job) return;
    rejectJob(rejectModal.job.id, rejectModal.reason || 'Did not meet compliance criteria');
    showToast(`Job "${rejectModal.job.title}" rejected.`, 'info', 'Job Rejected');
    setRejectModal({ show: false, job: null, reason: '' });
    if (previewJob?.id === rejectModal.job.id) setPreviewJob(null);
  };

  return (
    <div className="job-approval-queue py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Job Approval Queue ({pendingJobs.length})</h3>
          <p className="text-muted small mb-0">Review pending employer submissions before publishing to public directory</p>
        </div>
        <Link to="/admin/jobs" className="btn btn-outline-secondary btn-sm">
          &larr; Master Jobs List
        </Link>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {pendingJobs.length > 0 ? (
          <div className="table-responsive">
            <table className="table yjk-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Job Title & Company</th>
                  <th>Location & Dept</th>
                  <th>Compensation</th>
                  <th>Submitted Date</th>
                  <th>Compliance Status</th>
                  <th className="text-end">Moderator Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingJobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <div className="fw-bold text-dark small">{job.title}</div>
                      <span className="text-primary small fw-semibold">{job.companyName}</span>
                    </td>
                    <td>
                      <span className="small text-secondary">{job.location} &bull; {job.department}</span>
                    </td>
                    <td>
                      <span className="small fw-semibold text-dark">{job.salaryDisplay || formatSalaryRange(job.minSalary, job.maxSalary)}</span>
                    </td>
                    <td className="small text-muted">{job.postedDate}</td>
                    <td>
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="text-end">
                      <div className="d-flex align-items-center justify-content-end gap-1">
                        <button
                          onClick={() => setPreviewJob(job)}
                          className="btn btn-outline-secondary btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem' }}
                        >
                          <i className="bi bi-eye me-1"></i> Preview
                        </button>
                        <button
                          onClick={() => handleApprove(job)}
                          className="btn btn-success btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem' }}
                        >
                          <i className="bi bi-check-lg me-1"></i> Approve
                        </button>
                        <button
                          onClick={() => setRejectModal({ show: true, job, reason: '' })}
                          className="btn btn-danger btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem' }}
                        >
                          <i className="bi bi-x-lg me-1"></i> Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4">
            <EmptyState
              icon="bi-check2-circle"
              title="No pending job approvals"
              message="The moderation queue is completely clear. All submitted job postings have been reviewed."
              actionText="View Active Jobs"
              onAction={() => window.location.href = '/admin/jobs'}
            />
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewJob && (
        <>
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15,23,42,0.6)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered modal-lg">
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header border-bottom">
                  <div>
                    <h5 className="modal-title fw-bold text-dark fs-6">{previewJob.title}</h5>
                    <span className="text-muted small">{previewJob.companyName} &bull; {previewJob.location}</span>
                  </div>
                  <button type="button" className="btn-close" onClick={() => setPreviewJob(null)}></button>
                </div>
                <div className="modal-body p-4" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                  <div className="p-3 bg-light rounded-3 border mb-3 small">
                    <div className="row g-2">
                      <div className="col-4"><strong>Salary:</strong> {previewJob.salaryDisplay}</div>
                      <div className="col-4"><strong>Mode:</strong> {previewJob.workMode}</div>
                      <div className="col-4"><strong>Openings:</strong> {previewJob.openings}</div>
                    </div>
                  </div>
                  <h6 className="fw-bold text-dark">Job Description</h6>
                  <p className="text-secondary small mb-3">{previewJob.description}</p>
                  <h6 className="fw-bold text-dark">Required Skills</h6>
                  <div className="mb-3">
                    {previewJob.skills?.map((s, idx) => (
                      <span key={idx} className="badge bg-light text-dark border me-1 mb-1">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="modal-footer border-top bg-light">
                  <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setPreviewJob(null)}>
                    Close Preview
                  </button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => { setRejectModal({ show: true, job: previewJob, reason: '' }); }}>
                    Reject Job
                  </button>
                  <button type="button" className="btn btn-success btn-sm" onClick={() => handleApprove(previewJob)}>
                    Approve & Set Live
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show" style={{ zIndex: 1055, opacity: 0.5 }}></div>
        </>
      )}

      {/* Reject Modal */}
      <ConfirmationModal
        show={rejectModal.show}
        title={`Reject Job Posting: ${rejectModal.job?.title}`}
        message="Please state a compliance or quality reason for rejecting this job posting."
        confirmText="Confirm Rejection"
        confirmVariant="danger"
        onConfirm={handleConfirmReject}
        onCancel={() => setRejectModal({ show: false, job: null, reason: '' })}
      >
        <div className="mt-2">
          <label className="form-label small fw-bold text-dark">Rejection Reason</label>
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="e.g. Incomplete description, unrealistic salary claims, compliance violation..."
            value={rejectModal.reason}
            onChange={(e) => setRejectModal(prev => ({ ...prev, reason: e.target.value }))}
          />
        </div>
      </ConfirmationModal>
    </div>
  );
};

export const ReportedJobsPage = () => {
  const { jobs, dismissReport, changeJobStatus } = useJobs();
  const { showToast } = useNotifications();

  const reportedJobs = jobs.filter(j => j.isReported);
  const [confirmModal, setConfirmModal] = useState({ show: false, job: null });

  const handleDismiss = (job) => {
    dismissReport(job.id);
    showToast(`Fraud report for "${job.title}" has been dismissed.`, 'info');
  };

  const handleTakeDown = () => {
    if (!confirmModal.job) return;
    changeJobStatus(confirmModal.job.id, 'Closed');
    dismissReport(confirmModal.job.id);
    showToast(`Job listing "${confirmModal.job.title}" taken down and closed.`, 'danger');
    setConfirmModal({ show: false, job: null });
  };

  return (
    <div className="reported-jobs-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Reported Jobs & Fraud Queue ({reportedJobs.length})</h3>
          <p className="text-muted small mb-0">Investigate user reports regarding suspicious compensation or misleading listings</p>
        </div>
        <Link to="/admin/dashboard" className="btn btn-outline-secondary btn-sm">
          &larr; Admin Dashboard
        </Link>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {reportedJobs.length > 0 ? (
          <div className="table-responsive">
            <table className="table yjk-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Job Title & Company</th>
                  <th>Report Details & Flag Reason</th>
                  <th>Current Status</th>
                  <th className="text-end">Moderator Action</th>
                </tr>
              </thead>
              <tbody>
                {reportedJobs.map(job => (
                  <tr key={job.id}>
                    <td>
                      <Link to={`/jobs/${job.id}`} className="fw-bold text-dark text-decoration-none">
                        {job.title}
                      </Link>
                      <div className="small text-muted">{job.companyName} &bull; {job.location}</div>
                    </td>
                    <td>
                      <div className="p-2 bg-danger-subtle text-danger rounded border border-danger-subtle small">
                        <i className="bi bi-exclamation-triangle-fill me-1"></i>
                        {job.reportReason || 'User flagged as potential recruitment fee scam or misleading compensation.'}
                      </div>
                    </td>
                    <td>
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="text-end">
                      <div className="d-flex align-items-center justify-content-end gap-1">
                        <button
                          onClick={() => handleDismiss(job)}
                          className="btn btn-outline-secondary btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem' }}
                        >
                          <i className="bi bi-check-circle me-1"></i> Dismiss
                        </button>
                        <button
                          onClick={() => setConfirmModal({ show: true, job })}
                          className="btn btn-danger btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem' }}
                        >
                          <i className="bi bi-slash-circle me-1"></i> Take Down
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4">
            <EmptyState
              icon="bi-shield-check"
              title="No reported jobs"
              message="There are no active fraud reports or flagged jobs in the moderation queue."
            />
          </div>
        )}
      </div>

      <ConfirmationModal
        show={confirmModal.show}
        title={`Take Down Job: ${confirmModal.job?.title}`}
        message="Are you sure you want to permanently close and remove this job posting? Candidates will no longer be able to view or apply."
        confirmText="Confirm Take Down"
        confirmVariant="danger"
        onConfirm={handleTakeDown}
        onCancel={() => setConfirmModal({ show: false, job: null })}
      />
    </div>
  );
};

export const CompanyVerificationPage = () => {
  const { companies, verifyCompany } = useJobs();
  const { showToast } = useNotifications();

  const handleVerify = (company, isApproved) => {
    verifyCompany(company.id, isApproved);
    showToast(
      isApproved ? `Company ${company.name} verified successfully!` : `Company ${company.name} verification rejected.`,
      isApproved ? 'success' : 'warning'
    );
  };

  return (
    <div className="company-verification-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Company Credential Verification</h3>
          <p className="text-muted small mb-0">Validate employer corporate filings, registration certificates, and domain ownership</p>
        </div>
        <Link to="/admin/companies" className="btn btn-outline-secondary btn-sm">
          &larr; Master Companies List
        </Link>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="table-responsive">
          <table className="table yjk-table align-middle mb-0">
            <thead>
              <tr>
                <th>Company</th>
                <th>Headquarters & Size</th>
                <th>Industry & Website</th>
                <th>Verification Status</th>
                <th className="text-end">Verification Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(comp => (
                <tr key={comp.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="rounded text-white d-flex align-items-center justify-content-center fw-bold"
                        style={{ width: '32px', height: '32px', backgroundColor: comp.logoBg || 'var(--yjk-primary)', fontSize: '0.8rem' }}
                      >
                        {comp.logo}
                      </span>
                      <div>
                        <div className="fw-bold text-dark small">{comp.name}</div>
                        <span className="text-muted small" style={{ fontSize: '0.75rem' }}>Founded {comp.foundedYear || 2018}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="small text-secondary">{comp.headquarters} &bull; {comp.size}</span>
                  </td>
                  <td>
                    <span className="small text-muted">{comp.industry}</span>
                  </td>
                  <td>
                    {comp.verified ? (
                      <span className="badge bg-success-subtle text-success border border-success-subtle small">
                        <i className="bi bi-patch-check-fill me-1"></i> Verified
                      </span>
                    ) : (
                      <span className="badge bg-warning-subtle text-warning-emphasis border small">
                        <i className="bi bi-hourglass-split me-1"></i> Pending Verification
                      </span>
                    )}
                  </td>
                  <td className="text-end">
                    <div className="d-flex align-items-center justify-content-end gap-1">
                      <button
                        onClick={() => handleVerify(comp, true)}
                        className="btn btn-success btn-sm py-1 px-2"
                        style={{ fontSize: '0.78rem' }}
                        disabled={comp.verified}
                      >
                        <i className="bi bi-check-circle me-1"></i> Approve
                      </button>
                      <button
                        onClick={() => handleVerify(comp, false)}
                        className="btn btn-outline-danger btn-sm py-1 px-2"
                        style={{ fontSize: '0.78rem' }}
                        disabled={!comp.verified}
                      >
                        Revoke
                      </button>
                    </div>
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
