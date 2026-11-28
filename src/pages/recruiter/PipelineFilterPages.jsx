import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const ShortlistedCandidatesPage = () => {
  const { user } = useAuth();
  const { jobs, applications } = useJobs();

  const recruiterId = user?.id || 'rec-1';
  const myJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);

  const shortlisted = applications.filter(a =>
    (a.recruiterId === recruiterId || myJobs.some(j => j.id === a.jobId)) &&
    (a.status === 'Shortlisted' || a.status === 'Interview Scheduled')
  );

  return (
    <div className="shortlisted-candidates-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Shortlisted Candidates ({shortlisted.length})</h3>
          <p className="text-muted small mb-0">High-potential applicants selected for interview stages</p>
        </div>
        <Link to="/recruiter/applicants" className="btn btn-outline-secondary btn-sm">
          &larr; All Applicants
        </Link>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {shortlisted.length > 0 ? (
          <div className="table-responsive">
            <table className="table yjk-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Position</th>
                  <th>Location & Exp</th>
                  <th>Status</th>
                  <th>Next Action</th>
                </tr>
              </thead>
              <tbody>
                {shortlisted.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <Link to={`/recruiter/candidate/${app.candidateId}?appId=${app.id}`} className="fw-bold text-dark text-decoration-none">
                        {app.candidateName}
                      </Link>
                      <div className="small text-muted">{app.candidateEmail}</div>
                    </td>
                    <td>
                      <span className="small fw-semibold text-secondary">{app.jobTitle}</span>
                    </td>
                    <td>
                      <span className="small text-dark">{app.candidateExperience} Yrs &bull; {app.candidateLocation}</span>
                    </td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                    <td>
                      <Link
                        to={`/recruiter/schedule-interview?candidateId=${app.candidateId}&jobId=${app.jobId}&appId=${app.id}`}
                        className="btn btn-yjk-secondary btn-sm"
                      >
                        <i className="bi bi-calendar-plus me-1"></i> {app.interview ? 'Reschedule' : 'Schedule Loop'}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4">
            <EmptyState
              icon="bi-star"
              title="No shortlisted candidates yet"
              message="Review candidate applicants and click the star icon to shortlist top prospects."
              actionText="Review Applicants"
              onAction={() => window.location.href = '/recruiter/applicants'}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export const RejectedCandidatesPage = () => {
  const { user } = useAuth();
  const { jobs, applications } = useJobs();

  const recruiterId = user?.id || 'rec-1';
  const myJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);

  const rejected = applications.filter(a =>
    (a.recruiterId === recruiterId || myJobs.some(j => j.id === a.jobId)) &&
    a.status === 'Rejected'
  );

  return (
    <div className="rejected-candidates-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Archived / Rejected Candidates ({rejected.length})</h3>
          <p className="text-muted small mb-0">Applicants not advancing in the current hiring cycle</p>
        </div>
        <Link to="/recruiter/applicants" className="btn btn-outline-secondary btn-sm">
          &larr; Back to Pipeline
        </Link>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {rejected.length > 0 ? (
          <div className="table-responsive">
            <table className="table yjk-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Position</th>
                  <th>Location</th>
                  <th>Evaluation Notes</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rejected.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <span className="fw-bold text-dark">{app.candidateName}</span>
                      <div className="small text-muted">{app.candidateEmail}</div>
                    </td>
                    <td>
                      <span className="small text-secondary">{app.jobTitle}</span>
                    </td>
                    <td className="small text-muted">{app.candidateLocation}</td>
                    <td>
                      <span className="small text-secondary fst-italic">
                        {app.internalNotes || 'Stack / experience misalignment'}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status="Rejected" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4">
            <EmptyState
              icon="bi-archive"
              title="No rejected candidates"
              message="No candidates have been marked as rejected in your current pipeline."
            />
          </div>
        )}
      </div>
    </div>
  );
};
