import React, { useState, useMemo } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { ConfirmationModal } from '../../components/common/ConfirmationModal.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const RecruiterApplicantsPage = () => {
  const { user } = useAuth();
  const { jobs, applications, updateApplicationStatus } = useJobs();
  const { showToast } = useNotifications();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const preselectedJobId = searchParams.get('jobId') || 'all';

  const recruiterId = user?.id || 'rec-1';
  const myJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);

  const [selectedJobId, setSelectedJobId] = useState(preselectedJobId);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [minExpFilter, setMinExpFilter] = useState(0);

  // Note Modal state
  const [noteModal, setNoteModal] = useState({
    show: false,
    app: null,
    notes: ''
  });

  const myApplicants = useMemo(() => {
    return applications.filter(a => {
      const matchRecruiter = a.recruiterId === recruiterId || myJobs.some(j => j.id === a.jobId);
      const matchJob = selectedJobId === 'all' || a.jobId === selectedJobId;
      const matchStatus = statusFilter === 'All' || a.status === statusFilter;
      const matchSearch = !searchTerm.trim() ||
        a.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.candidateLocation.toLowerCase().includes(searchTerm.toLowerCase());
      const matchExp = (a.candidateExperience || 0) >= minExpFilter;

      return matchRecruiter && matchJob && matchStatus && matchSearch && matchExp;
    });
  }, [applications, recruiterId, myJobs, selectedJobId, statusFilter, searchTerm, minExpFilter]);

  const handleStatusChange = (app, newStatus) => {
    updateApplicationStatus(app.id, newStatus, `Updated by recruiter to ${newStatus}`);
    showToast(`Applicant ${app.candidateName} status updated to ${newStatus}.`, 'success');
  };

  const handleOpenNotes = (app) => {
    setNoteModal({
      show: true,
      app,
      notes: app.internalNotes || ''
    });
  };

  const handleSaveNotes = () => {
    if (!noteModal.app) return;
    updateApplicationStatus(noteModal.app.id, noteModal.app.status, noteModal.notes);
    showToast('Internal evaluation note saved.', 'info');
    setNoteModal({ show: false, app: null, notes: '' });
  };

  return (
    <div className="recruiter-applicants-page py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Candidate Applicants Pipeline ({myApplicants.length})</h3>
          <p className="text-muted small mb-0">Screen incoming resumes, shortlist high-potential talent, and schedule interviews</p>
        </div>
        <Link to="/recruiter/schedule-interview" className="btn btn-yjk-secondary btn-sm">
          <i className="bi bi-calendar-plus me-1"></i> Schedule Interview
        </Link>
      </div>

      {/* Filter Header */}
      <div className="bg-white p-3 p-md-4 rounded-3 border mb-4 shadow-xs">
        <div className="row g-2 align-items-center">
          <div className="col-lg-4 col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0 text-muted">
                <i className="bi bi-search text-primary"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-light"
                placeholder="Search candidate name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="col-lg-3 col-md-4">
            <select
              className="form-select bg-light text-secondary"
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
            >
              <option value="all">All Job Postings</option>
              {myJobs.map(j => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </select>
          </div>

          <div className="col-lg-3 col-md-3">
            <select
              className="form-select bg-light text-secondary"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Pipeline Statuses</option>
              <option value="Applied">Applied (New)</option>
              <option value="Under Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
              <option value="Offered">Offered</option>
              <option value="Rejected">Rejected</option>
              <option value="Withdrawn">Withdrawn</option>
            </select>
          </div>

          <div className="col-lg-2 col-md-12">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedJobId('all');
                setStatusFilter('All');
                setMinExpFilter(0);
              }}
              className="btn btn-outline-secondary w-100"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Applicants Table */}
      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {myApplicants.length > 0 ? (
          <div className="table-responsive">
            <table className="table yjk-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Candidate Name</th>
                  <th>Target Position</th>
                  <th>Experience & Location</th>
                  <th>Submitted Date</th>
                  <th>Pipeline Status</th>
                  <th className="text-end">Quick Actions</th>
                </tr>
              </thead>
              <tbody>
                {myApplicants.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <Link
                        to={`/recruiter/candidate/${app.candidateId || 'user-seeker-1'}?appId=${app.id}`}
                        className="fw-bold text-dark text-decoration-none hover-primary"
                      >
                        {app.candidateName}
                      </Link>
                      <div className="small text-muted" style={{ fontSize: '0.75rem' }}>
                        {app.candidateEmail} &bull; {app.candidatePhone}
                      </div>
                    </td>
                    <td>
                      <span className="small fw-semibold text-secondary">{app.jobTitle}</span>
                    </td>
                    <td>
                      <span className="small text-dark fw-medium">{app.candidateExperience} Years</span>
                      <div className="small text-muted">{app.candidateLocation}</div>
                    </td>
                    <td className="small text-muted">{app.appliedDate}</td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="text-end">
                      <div className="d-flex align-items-center justify-content-end gap-1">
                        {/* Shortlist Button */}
                        <button
                          onClick={() => handleStatusChange(app, 'Shortlisted')}
                          className="btn btn-sm btn-outline-success p-1 px-2"
                          title="Shortlist Candidate"
                          disabled={app.status === 'Shortlisted'}
                        >
                          <i className="bi bi-star"></i>
                        </button>

                        {/* Schedule Interview */}
                        <Link
                          to={`/recruiter/schedule-interview?candidateId=${app.candidateId}&jobId=${app.jobId}&appId=${app.id}`}
                          className="btn btn-sm btn-outline-primary p-1 px-2"
                          title="Schedule Interview"
                        >
                          <i className="bi bi-calendar-plus"></i>
                        </Link>

                        {/* Notes */}
                        <button
                          onClick={() => handleOpenNotes(app)}
                          className="btn btn-sm btn-outline-secondary p-1 px-2"
                          title="Internal Recruiter Notes"
                        >
                          <i className="bi bi-sticky"></i>
                        </button>

                        {/* Reject */}
                        <button
                          onClick={() => handleStatusChange(app, 'Rejected')}
                          className="btn btn-sm btn-outline-danger p-1 px-2"
                          title="Reject Candidate"
                          disabled={app.status === 'Rejected'}
                        >
                          <i className="bi bi-x-circle"></i>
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
              icon="bi-people"
              title="No candidates match your filters"
              message="No applicants matched the selected vacancy, keyword, or pipeline criteria."
              actionText="Reset All Filters"
              onAction={() => {
                setSearchTerm('');
                setSelectedJobId('all');
                setStatusFilter('All');
              }}
            />
          </div>
        )}
      </div>

      {/* Internal Notes Modal */}
      {noteModal.show && (
        <>
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15,23,42,0.6)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header border-bottom">
                  <h5 className="modal-title fw-bold fs-6">
                    Internal Recruiter Notes: {noteModal.app?.candidateName}
                  </h5>
                  <button type="button" className="btn-close" onClick={() => setNoteModal({ show: false, app: null, notes: '' })}></button>
                </div>
                <div className="modal-body p-4">
                  <p className="text-muted small mb-2">
                    These notes are visible only to your internal hiring team and administrator auditors.
                  </p>
                  <textarea
                    rows="5"
                    className="form-control"
                    placeholder="Enter screening impressions, salary expectations, technical strengths, or behavioral feedback..."
                    value={noteModal.notes}
                    onChange={(e) => setNoteModal(prev => ({ ...prev, notes: e.target.value }))}
                  ></textarea>
                </div>
                <div className="modal-footer border-top bg-light">
                  <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setNoteModal({ show: false, app: null, notes: '' })}>
                    Cancel
                  </button>
                  <button type="button" className="btn btn-yjk-primary btn-sm" onClick={handleSaveNotes}>
                    Save Notes
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show" style={{ zIndex: 1055, opacity: 0.5 }}></div>
        </>
      )}
    </div>
  );
};
