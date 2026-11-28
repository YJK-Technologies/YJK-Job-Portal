import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { ConfirmationModal } from '../../components/common/ConfirmationModal.jsx';
import { Pagination } from '../../components/common/Pagination.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { paginate } from '../../utils/helpers.js';
import { formatSalaryRange, formatExperience } from '../../utils/formatters.js';

export const ManageJobsPage = () => {
  const { user } = useAuth();
  const { jobs, applications, changeJobStatus, deleteJob } = useJobs();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const recruiterId = user?.id || 'rec-1';
  const myJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Confirmation modal state
  const [confirmModal, setConfirmModal] = useState({
    show: false,
    title: '',
    message: '',
    action: null
  });

  const departments = ['All', ...Array.from(new Set(myJobs.map(j => j.department).filter(Boolean)))];

  const filteredJobs = useMemo(() => {
    return myJobs.filter(j => {
      const matchSearch = !searchTerm.trim() ||
        j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.skills?.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchStatus = statusFilter === 'All' || j.status === statusFilter;
      const matchDept = departmentFilter === 'All' || j.department === departmentFilter;

      return matchSearch && matchStatus && matchDept;
    });
  }, [myJobs, searchTerm, statusFilter, departmentFilter]);

  const paginationData = paginate(filteredJobs, currentPage, 8);

  const handleToggleStatus = (job) => {
    const nextStatus = job.status === 'Active' ? 'Paused' : 'Active';
    changeJobStatus(job.id, nextStatus);
    showToast(`Job "${job.title}" is now ${nextStatus}.`, 'info');
  };

  const handleCloseJob = (job) => {
    setConfirmModal({
      show: true,
      title: 'Close Job Listing',
      message: `Are you sure you want to close "${job.title}"? Candidates will no longer be able to submit new applications for this role.`,
      action: () => {
        changeJobStatus(job.id, 'Closed');
        showToast(`Job "${job.title}" has been closed.`, 'warning');
        setConfirmModal({ show: false, title: '', message: '', action: null });
      }
    });
  };

  const handleDeleteJob = (job) => {
    setConfirmModal({
      show: true,
      title: 'Delete Job Posting',
      message: `Are you sure you want to permanently delete "${job.title}"? This action cannot be reversed.`,
      action: () => {
        deleteJob(job.id);
        showToast(`Job "${job.title}" has been deleted.`, 'danger');
        setConfirmModal({ show: false, title: '', message: '', action: null });
      }
    });
  };

  return (
    <div className="manage-jobs-page py-2">
      {/* Top Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Manage Job Postings ({myJobs.length})</h3>
          <p className="text-muted small mb-0">Monitor vacancy statuses, applicant counts, and publication states</p>
        </div>
        <Link to="/recruiter/post-job" className="btn btn-yjk-secondary btn-sm">
          <i className="bi bi-plus-lg me-1"></i> Post New Job
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-3 rounded-3 border mb-4 shadow-xs">
        <div className="row g-2 align-items-center">
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0 text-muted">
                <i className="bi bi-search text-primary"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-light"
                placeholder="Search postings by title, skill, or location..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>

          <div className="col-md-3 col-6">
            <select
              className="form-select bg-light text-secondary"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Closed">Closed</option>
              <option value="Draft">Draft</option>
              <option value="Pending Approval">Pending Approval</option>
            </select>
          </div>

          <div className="col-md-3 col-6">
            <select
              className="form-select bg-light text-secondary"
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              {departments.map(d => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Departments' : d}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-1">
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('All');
                setDepartmentFilter('All');
              }}
              className="btn btn-outline-secondary w-100"
              title="Reset Filters"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Postings Table */}
      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        {paginationData.items.length > 0 ? (
          <>
            <div className="table-responsive">
              <table className="table yjk-table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Job Title & Location</th>
                    <th>Department</th>
                    <th>Compensation</th>
                    <th>Applicants</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginationData.items.map((job) => {
                    const applicantCount = applications.filter(a => a.jobId === job.id).length;
                    return (
                      <tr key={job.id}>
                        <td>
                          <Link to={`/jobs/${job.id}`} className="fw-bold text-dark text-decoration-none">
                            {job.title}
                          </Link>
                          <div className="text-muted small">
                            <i className="bi bi-geo-alt me-1"></i> {job.location} &bull; {job.workMode}
                          </div>
                        </td>
                        <td>
                          <span className="small text-secondary">{job.department}</span>
                        </td>
                        <td>
                          <span className="small fw-semibold text-dark">
                            {job.salaryDisplay || formatSalaryRange(job.minSalary, job.maxSalary)}
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/recruiter/applicants?jobId=${job.id}`}
                            className="badge bg-primary-subtle text-primary border text-decoration-none px-2 py-1"
                          >
                            <i className="bi bi-people me-1"></i> {applicantCount} Applicants
                          </Link>
                        </td>
                        <td>
                          <StatusBadge status={job.status} />
                        </td>
                        <td className="text-end">
                          <div className="dropdown d-inline-block">
                            <button
                              className="btn btn-light btn-sm border"
                              type="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="bi bi-three-dots-vertical"></i>
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end shadow-sm border small py-1">
                              <li>
                                <Link to={`/jobs/${job.id}`} className="dropdown-item py-1">
                                  <i className="bi bi-eye me-2 text-muted"></i> Public Preview
                                </Link>
                              </li>
                              <li>
                                <Link to={`/recruiter/edit-job/${job.id}`} className="dropdown-item py-1">
                                  <i className="bi bi-pencil me-2 text-primary"></i> Edit Listing
                                </Link>
                              </li>
                              <li>
                                <Link to={`/recruiter/applicants?jobId=${job.id}`} className="dropdown-item py-1">
                                  <i className="bi bi-people me-2 text-teal"></i> View Applicants
                                </Link>
                              </li>
                              <li>
                                <button
                                  className="dropdown-item py-1"
                                  onClick={() => handleToggleStatus(job)}
                                >
                                  <i className={`bi ${job.status === 'Active' ? 'bi-pause-circle text-warning' : 'bi-play-circle text-success'} me-2`}></i>
                                  {job.status === 'Active' ? 'Pause Listing' : 'Activate Listing'}
                                </button>
                              </li>
                              <li><hr className="dropdown-divider my-1" /></li>
                              <li>
                                <button
                                  className="dropdown-item py-1 text-danger"
                                  onClick={() => handleCloseJob(job)}
                                >
                                  <i className="bi bi-slash-circle me-2"></i> Close Job
                                </button>
                              </li>
                              <li>
                                <button
                                  className="dropdown-item py-1 text-danger"
                                  onClick={() => handleDeleteJob(job)}
                                >
                                  <i className="bi bi-trash3 me-2"></i> Delete Posting
                                </button>
                              </li>
                            </ul>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3 border-top">
              <Pagination
                currentPage={paginationData.currentPage}
                totalPages={paginationData.totalPages}
                totalItems={paginationData.totalItems}
                startIndex={paginationData.startIndex}
                endIndex={paginationData.endIndex}
                onPageChange={(p) => setCurrentPage(p)}
              />
            </div>
          </>
        ) : (
          <div className="p-4">
            <EmptyState
              icon="bi-briefcase"
              title="No postings match your criteria"
              message="No jobs match the current search term or filter selection."
              actionText="Post a New Job"
              onAction={() => navigate('/recruiter/post-job')}
            />
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        show={confirmModal.show}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText="Confirm"
        confirmVariant="danger"
        onConfirm={confirmModal.action}
        onCancel={() => setConfirmModal({ show: false, title: '', message: '', action: null })}
      />
    </div>
  );
};
