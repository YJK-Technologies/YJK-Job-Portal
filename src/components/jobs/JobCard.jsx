import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatSalaryRange, formatExperience, formatRelativeTime } from '../../utils/formatters.js';
import { ApplyModal } from './ApplyModal.jsx';

export const JobCard = ({ job, onSaveToggle }) => {
  const { isJobSaved, toggleSaveJob, hasApplied } = useJobs();
  const { user } = useAuth();
  const [showApplyModal, setShowApplyModal] = useState(false);

  if (!job) return null;

  const saved = isJobSaved(job.id);
  const applied = hasApplied(job.id, user?.id);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveJob(job.id);
    if (onSaveToggle) onSaveToggle(job.id);
  };

  return (
    <>
      <div className={`job-card mb-3 ${job.isFeatured ? 'featured-border' : ''}`}>
        <div className="d-flex justify-content-between align-items-start gap-3">
          {/* Company Logo and Job Header */}
          <div className="d-flex gap-3 align-items-start flex-grow-1">
            <div
              className="rounded-3 text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0 shadow-sm"
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: job.companyLogoBg || 'var(--yjk-primary)',
                fontSize: '1.1rem'
              }}
            >
              {job.companyLogo || 'CO'}
            </div>

            <div className="flex-grow-1">
              <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                <Link
                  to={`/jobs/${job.id}`}
                  className="fw-bold text-dark text-decoration-none fs-6 hover-primary"
                >
                  {job.title}
                </Link>
                {job.isFeatured && (
                  <span className="badge bg-warning text-dark small" style={{ fontSize: '0.68rem' }}>
                    Featured
                  </span>
                )}
                {job.isFresher && (
                  <span className="badge bg-info-subtle text-info-emphasis small" style={{ fontSize: '0.68rem' }}>
                    Fresher Friendly
                  </span>
                )}
              </div>

              <div className="d-flex align-items-center gap-2 text-muted small flex-wrap mb-2">
                <Link
                  to={`/companies/${job.companyId}`}
                  className="text-secondary fw-semibold text-decoration-none"
                >
                  {job.companyName}
                </Link>
                <span>&bull;</span>
                <span className="text-secondary">
                  <i className="bi bi-geo-alt me-1"></i>
                  {job.location}
                </span>
                <span>&bull;</span>
                <span className="badge bg-light text-dark border">
                  {job.workMode || 'Hybrid'}
                </span>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className={`btn btn-sm rounded-circle p-2 border-0 flex-shrink-0 ${saved ? 'text-danger bg-danger-subtle' : 'text-muted bg-light'}`}
            title={saved ? 'Remove from Saved Jobs' : 'Save this job'}
            aria-label="Save job"
          >
            <i className={`bi ${saved ? 'bi-bookmark-heart-fill' : 'bi-bookmark'} fs-6`}></i>
          </button>
        </div>

        {/* Core Metadata Badges: Experience, Salary, Job Type */}
        <div className="d-flex align-items-center gap-3 flex-wrap small text-secondary my-3 py-2 px-3 bg-light rounded-2 border">
          <div className="d-flex align-items-center gap-1">
            <i className="bi bi-briefcase text-primary"></i>
            <span>{formatExperience(job.minExperience, job.maxExperience)}</span>
          </div>
          <span className="text-muted d-none d-sm-inline">|</span>
          <div className="d-flex align-items-center gap-1">
            <i className="bi bi-cash-stack text-success"></i>
            <span className="fw-semibold text-dark">{job.salaryDisplay || formatSalaryRange(job.minSalary, job.maxSalary)}</span>
          </div>
          <span className="text-muted d-none d-sm-inline">|</span>
          <div className="d-flex align-items-center gap-1">
            <i className="bi bi-clock-history text-muted"></i>
            <span>{job.jobType || 'Full-time'}</span>
          </div>
        </div>

        {/* Skills Tag Chips */}
        <div className="mb-3">
          {job.skills?.slice(0, 5).map((skill, index) => (
            <span key={index} className="skill-pill">
              {skill}
            </span>
          ))}
          {job.skills?.length > 5 && (
            <span className="small text-muted ms-1">
              +{job.skills.length - 5} more
            </span>
          )}
        </div>

        {/* Card Footer: Posted date & Action buttons */}
        <div className="d-flex justify-content-between align-items-center pt-2 border-top flex-wrap gap-2">
          <div className="small text-muted">
            <i className="bi bi-calendar3 me-1"></i> Posted {formatRelativeTime(job.postedDate)}
          </div>

          <div className="d-flex align-items-center gap-2">
            <Link
              to={`/jobs/${job.id}`}
              className="btn btn-yjk-outline-primary btn-sm px-3"
            >
              Details
            </Link>

            {applied ? (
              <span className="btn btn-success btn-sm px-3 disabled d-flex align-items-center gap-1 opacity-100">
                <i className="bi bi-check-circle-fill"></i> Applied
              </span>
            ) : (
              <button
                onClick={() => setShowApplyModal(true)}
                className="btn btn-yjk-primary btn-sm px-3"
              >
                Apply Now
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <ApplyModal
        job={job}
        show={showApplyModal}
        onClose={() => setShowApplyModal(false)}
      />
    </>
  );
};
