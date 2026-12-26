import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { formatSalaryRange, formatExperience, formatRelativeTime } from '../../utils/formatters.js';
import { ApplyModal } from '../../components/jobs/ApplyModal.jsx';
import { JobCard } from '../../components/jobs/JobCard.jsx';
import { ConfirmationModal } from '../../components/common/ConfirmationModal.jsx';

export const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, companies, isJobSaved, toggleSaveJob, hasApplied, reportJob } = useJobs();
  const { user } = useAuth();
  const { showToast } = useNotifications();

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');

  const job = jobs.find(j => j.id === id);

  if (!job) {
    return (
      <div className="container py-5 text-center">
        <div className="py-5">
          <i className="bi bi-exclamation-circle text-warning display-3"></i>
          <h3 className="fw-bold text-dark mt-3">Job Listing Not Found</h3>
          <p className="text-muted">The job posting you are looking for may have been closed or removed.</p>
          <Link to="/jobs" className="btn btn-yjk-primary mt-2">
            Browse All Jobs
          </Link>
        </div>
      </div>
    );
  }

  const company = companies.find(c => c.id === job.companyId) || {
    name: job.companyName,
    tag: 'Enterprise Technology Firm',
    description: 'Leading global organization innovating enterprise software.',
    headquarters: job.location,
    size: '1,000+ employees',
    website: 'https://example.com'
  };

  const saved = isJobSaved(job.id);
  const applied = hasApplied(job.id, user?.id);

  const similarJobs = jobs
    .filter(j => j.id !== job.id && (j.department === job.department || j.industry === job.industry))
    .slice(0, 3);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Job listing link copied to clipboard!', 'success', 'Link Copied');
  };

  const handleConfirmReport = () => {
    if (!reportReason.trim()) {
      showToast('Please state a reason for reporting this job.', 'warning');
      return;
    }
    reportJob(job.id, reportReason);
    setShowReportModal(false);
    showToast('Report submitted for administrative review. Thank you for keeping our community safe.', 'info', 'Report Received');
    setReportReason('');
  };

  return (
    <div className="py-4">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small text-muted">
            <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/jobs" className="text-decoration-none">Jobs</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{job.title}</li>
          </ol>
        </nav>

        {/* Top Header Card */}
        <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
            <div className="d-flex gap-3 align-items-start">
              <div
                className="rounded-3 text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                style={{
                  width: '64px',
                  height: '64px',
                  backgroundColor: job.companyLogoBg || 'var(--yjk-primary)',
                  fontSize: '1.4rem'
                }}
              >
                {job.companyLogo || 'CO'}
              </div>

              <div>
                <h1 className="fw-bold text-dark fs-4 mb-1">{job.title}</h1>
                <div className="d-flex align-items-center gap-2 flex-wrap mb-2">
                  <Link to={`/companies/${job.companyId}`} className="text-primary fw-semibold text-decoration-none fs-6">
                    {job.companyName}
                  </Link>
                  <span className="text-muted">&bull;</span>
                  <span className="badge bg-teal-subtle text-teal border">
                    {job.workMode || 'Hybrid'}
                  </span>
                  {job.isFeatured && (
                    <span className="badge bg-warning text-dark">Featured</span>
                  )}
                  {job.isFresher && (
                    <span className="badge bg-info-subtle text-info-emphasis">Fresher Role</span>
                  )}
                </div>

                <div className="d-flex align-items-center gap-3 text-muted small flex-wrap">
                  <span><i className="bi bi-geo-alt me-1"></i> {job.location}</span>
                  <span><i className="bi bi-briefcase me-1"></i> {formatExperience(job.minExperience, job.maxExperience)}</span>
                  <span><i className="bi bi-cash-stack me-1 text-success"></i> <strong className="text-dark">{job.salaryDisplay || formatSalaryRange(job.minSalary, job.maxSalary)}</strong></span>
                  <span><i className="bi bi-clock-history me-1"></i> Posted {formatRelativeTime(job.postedDate)}</span>
                </div>
              </div>
            </div>

            {/* Top Action Buttons */}
            <div className="d-flex align-items-center gap-2 mt-2 mt-sm-0">
              <button
                onClick={handleShare}
                className="btn btn-outline-secondary btn-sm p-2 rounded-circle"
                title="Share Job"
              >
                <i className="bi bi-share"></i>
              </button>

              <button
                onClick={() => toggleSaveJob(job.id)}
                className={`btn btn-sm rounded-circle p-2 ${saved ? 'btn-danger text-white' : 'btn-outline-secondary'}`}
                title={saved ? 'Unsave Job' : 'Save Job'}
              >
                <i className={`bi ${saved ? 'bi-bookmark-heart-fill' : 'bi-bookmark'}`}></i>
              </button>

              {applied ? (
                <button className="btn btn-success btn-sm px-4 fw-semibold disabled opacity-100 d-flex align-items-center gap-1">
                  <i className="bi bi-check-circle-fill"></i> Applied
                </button>
              ) : (
                <button
                  onClick={() => setShowApplyModal(true)}
                  className="btn btn-yjk-primary btn-sm px-4 fw-semibold"
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Content Columns: Left Details + Right Company Sidebar */}
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="bg-white p-4 rounded-3 border mb-4">
              {/* Job Highlights */}
              <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Job Overview</h5>
              <div className="row g-3 mb-4 small">
                <div className="col-sm-6 col-md-4">
                  <div className="p-3 bg-light rounded-2 border">
                    <span className="text-muted d-block">Department</span>
                    <strong className="text-dark">{job.department || 'Engineering'}</strong>
                  </div>
                </div>
                <div className="col-sm-6 col-md-4">
                  <div className="p-3 bg-light rounded-2 border">
                    <span className="text-muted d-block">Employment Type</span>
                    <strong className="text-dark">{job.jobType || 'Full-time'}</strong>
                  </div>
                </div>
                <div className="col-sm-6 col-md-4">
                  <div className="p-3 bg-light rounded-2 border">
                    <span className="text-muted d-block">Number of Openings</span>
                    <strong className="text-dark">{job.openings || 1} Openings</strong>
                  </div>
                </div>
                <div className="col-sm-6 col-md-4">
                  <div className="p-3 bg-light rounded-2 border">
                    <span className="text-muted d-block">Education</span>
                    <strong className="text-dark text-truncate d-block">{job.education || 'Bachelor\'s Degree'}</strong>
                  </div>
                </div>
                <div className="col-sm-6 col-md-4">
                  <div className="p-3 bg-light rounded-2 border">
                    <span className="text-muted d-block">Application Deadline</span>
                    <strong className="text-dark">{job.deadline || 'Nov 30, 2026'}</strong>
                  </div>
                </div>
                <div className="col-sm-6 col-md-4">
                  <div className="p-3 bg-light rounded-2 border">
                    <span className="text-muted d-block">Industry</span>
                    <strong className="text-dark">{job.industry || 'Technology'}</strong>
                  </div>
                </div>
              </div>

              {/* Skills Required */}
              <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Required Technical Skills</h5>
              <div className="mb-4">
                {job.skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="badge bg-light text-dark border px-3 py-2 me-2 mb-2"
                    style={{ fontSize: '0.85rem' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Job Description */}
              <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Full Job Description</h5>
              <div className="text-secondary mb-4" style={{ lineHeight: 1.7, fontSize: '0.95rem' }}>
                <p>{job.description}</p>
              </div>

              {/* Key Responsibilities */}
              {job.responsibilities && job.responsibilities.length > 0 && (
                <div className="mb-4">
                  <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Key Responsibilities</h5>
                  <ul className="text-secondary ps-3" style={{ lineHeight: 1.7, fontSize: '0.925rem' }}>
                    {job.responsibilities.map((resp, i) => (
                      <li key={i} className="mb-2">{resp}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Qualifications */}
              {job.qualifications && job.qualifications.length > 0 && (
                <div className="mb-4">
                  <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Qualifications & Experience</h5>
                  <ul className="text-secondary ps-3" style={{ lineHeight: 1.7, fontSize: '0.925rem' }}>
                    {job.qualifications.map((qual, i) => (
                      <li key={i} className="mb-2">{qual}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Benefits */}
              {job.benefits && job.benefits.length > 0 && (
                <div className="mb-4">
                  <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Perks & Compensation Benefits</h5>
                  <div className="row g-2">
                    {job.benefits.map((b, i) => (
                      <div key={i} className="col-sm-6">
                        <div className="d-flex align-items-center gap-2 p-2 bg-light rounded border small">
                          <i className="bi bi-check-circle-fill text-success"></i>
                          <span>{b}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Bar at Bottom */}
              <div className="pt-4 border-top d-flex justify-content-between align-items-center flex-wrap gap-3">
                <div className="d-flex gap-2">
                  {applied ? (
                    <span className="btn btn-success disabled opacity-100">
                      <i className="bi bi-check-circle-fill me-1"></i> Already Applied
                    </span>
                  ) : (
                    <button
                      onClick={() => setShowApplyModal(true)}
                      className="btn btn-yjk-primary px-4 fw-semibold"
                    >
                      Apply Now for this Position
                    </button>
                  )}
                  <button
                    onClick={() => toggleSaveJob(job.id)}
                    className="btn btn-yjk-outline-primary"
                  >
                    <i className={`bi ${saved ? 'bi-bookmark-heart-fill text-danger' : 'bi-bookmark'} me-1`}></i>
                    {saved ? 'Saved' : 'Save Job'}
                  </button>
                </div>

                <button
                  onClick={() => setShowReportModal(true)}
                  className="btn btn-link text-muted small p-0 text-decoration-none"
                >
                  <i className="bi bi-flag me-1"></i> Report Suspicious Job
                </button>
              </div>
            </div>

            {/* Similar Jobs Section */}
            {similarJobs.length > 0 && (
              <div className="mt-4">
                <h5 className="fw-bold text-dark mb-3">Similar Opportunities</h5>
                {similarJobs.map(sj => (
                  <JobCard key={sj.id} job={sj} />
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar: Company Card */}
          <div className="col-lg-4">
            <div className="bg-white p-4 rounded-3 border mb-4">
              <h6 className="fw-bold text-dark mb-3">About the Hiring Company</h6>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div
                  className="rounded-3 text-white d-flex align-items-center justify-content-center fw-bold"
                  style={{ width: '48px', height: '48px', backgroundColor: company.logoBg || 'var(--yjk-primary)' }}
                >
                  {company.logo || 'CO'}
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-0">{company.name}</h6>
                  <span className="small text-muted">{company.industry}</span>
                </div>
              </div>

              <p className="small text-secondary mb-3" style={{ lineHeight: 1.6 }}>
                {company.description}
              </p>

              <div className="small border-top pt-3 mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Headquarters:</span>
                  <strong className="text-dark">{company.headquarters}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Company Size:</span>
                  <strong className="text-dark">{company.size}</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Website:</span>
                  <a href={company.website} target="_blank" rel="noreferrer" className="text-primary text-truncate" style={{ maxWidth: '160px' }}>
                    {company.website?.replace('https://', '')}
                  </a>
                </div>
              </div>

              <Link
                to={`/companies/${job.companyId}`}
                className="btn btn-yjk-outline-primary btn-sm w-100"
              >
                View Full Company Profile
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <ApplyModal
        job={job}
        show={showApplyModal}
        onClose={() => setShowApplyModal(false)}
      />

      {/* Report Modal */}
      <ConfirmationModal
        show={showReportModal}
        title="Report Job Posting"
        message="Please help us understand why this job should be reviewed by YJK Portal moderators."
        confirmText="Submit Report"
        confirmVariant="danger"
        onConfirm={handleConfirmReport}
        onCancel={() => setShowReportModal(false)}
      >
        <div className="mt-2">
          <label className="form-label small fw-bold text-dark">Reason for Report</label>
          <textarea
            className="form-control form-control-sm"
            rows="3"
            placeholder="e.g. Fraudulent recruitment fees, suspicious link, misleading compensation, discriminatory requirements..."
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
          ></textarea>
        </div>
      </ConfirmationModal>
    </div>
  );
};
