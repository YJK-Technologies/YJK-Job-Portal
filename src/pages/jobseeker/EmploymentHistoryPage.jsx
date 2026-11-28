import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';

export const EmploymentHistoryPage = () => {
  const { user } = useAuth();
  const { candidates, updateCandidateProfile } = useJobs();
  const { showToast } = useNotifications();

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];
  const [history, setHistory] = useState(candidate.employmentHistory || []);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    role: '',
    company: '',
    duration: '',
    description: ''
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.role || !form.company) {
      showToast('Please enter both role and company name.', 'warning');
      return;
    }
    const updated = [form, ...history];
    setHistory(updated);
    updateCandidateProfile(candidate.id, { employmentHistory: updated });
    setShowModal(false);
    setForm({ role: '', company: '', duration: '', description: '' });
    showToast('Employment record added successfully!', 'success');
  };

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to remove this employment record?')) {
      const updated = history.filter((_, i) => i !== index);
      setHistory(updated);
      updateCandidateProfile(candidate.id, { employmentHistory: updated });
      showToast('Employment record removed.', 'info');
    }
  };

  return (
    <div className="employment-history-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Employment History</h3>
          <p className="text-muted small mb-0">Record your past roles, company tenures, and key project impacts</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-yjk-primary btn-sm">
          <i className="bi bi-plus-lg me-1"></i> Add Experience
        </button>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs">
        {history.length > 0 ? (
          <div className="d-flex flex-column gap-4">
            {history.map((item, idx) => (
              <div key={idx} className="p-4 bg-light rounded-3 border position-relative">
                <button
                  onClick={() => handleDelete(idx)}
                  className="btn btn-link text-danger position-absolute top-0 end-0 m-3 p-1"
                  title="Remove position"
                >
                  <i className="bi bi-trash3"></i>
                </button>

                <div className="d-flex align-items-center gap-2 mb-1 pe-4">
                  <h5 className="fw-bold text-dark mb-0">{item.role}</h5>
                  <span className="badge bg-white text-dark border small">{item.duration}</span>
                </div>

                <div className="text-primary fw-semibold small mb-2">
                  <i className="bi bi-building me-1"></i> {item.company}
                </div>

                <p className="text-secondary small mb-0" style={{ lineHeight: 1.7 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 text-muted small">
            <i className="bi bi-briefcase display-5 text-muted d-block mb-2"></i>
            No employment history added yet. Click "Add Experience" to add your roles.
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <>
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15,23,42,0.6)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header border-bottom">
                  <h5 className="modal-title fw-bold fs-6">Add Employment Record</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <form onSubmit={handleSave}>
                  <div className="modal-body p-4">
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Job Title / Designation</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. Senior Software Engineer"
                        value={form.role}
                        onChange={(e) => setForm(prev => ({ ...prev, role: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Company Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. TechNovus Solutions"
                        value={form.company}
                        onChange={(e) => setForm(prev => ({ ...prev, company: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Duration / Dates</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. 2022 - Present"
                        value={form.duration}
                        onChange={(e) => setForm(prev => ({ ...prev, duration: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Key Responsibilities & Achievements</label>
                      <textarea
                        rows="4"
                        className="form-control"
                        placeholder="Describe system architecture, team size, tools used, and measurable results..."
                        value={form.description}
                        onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                      ></textarea>
                    </div>
                  </div>
                  <div className="modal-footer border-top bg-light">
                    <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setShowModal(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-yjk-primary btn-sm">
                      Save Experience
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
