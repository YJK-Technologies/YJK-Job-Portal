import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { POPULAR_SKILLS } from '../../data/categoriesSkillsData.js';

export const SkillsEducationPage = () => {
  const { user } = useAuth();
  const { candidates, updateCandidateProfile } = useJobs();
  const { showToast } = useNotifications();

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];

  const [skills, setSkills] = useState(candidate.skills || []);
  const [newSkillInput, setNewSkillInput] = useState('');

  // Education state
  const [educationList, setEducationList] = useState(candidate.education || []);
  const [showEduModal, setShowEduModal] = useState(false);
  const [eduForm, setEduForm] = useState({
    degree: '',
    institution: '',
    year: '',
    grade: ''
  });

  const handleAddSkill = (skillToAdd) => {
    const s = (skillToAdd || newSkillInput).trim();
    if (!s) return;
    if (skills.includes(s)) {
      showToast('Skill already added', 'warning');
      return;
    }
    const updated = [...skills, s];
    setSkills(updated);
    updateCandidateProfile(candidate.id, { skills: updated });
    setNewSkillInput('');
    showToast(`Added skill: ${s}`, 'success');
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updated = skills.filter(s => s !== skillToRemove);
    setSkills(updated);
    updateCandidateProfile(candidate.id, { skills: updated });
    showToast(`Removed skill: ${skillToRemove}`, 'info');
  };

  const handleSaveEducation = (e) => {
    e.preventDefault();
    if (!eduForm.degree || !eduForm.institution) {
      showToast('Please fill in degree and institution', 'warning');
      return;
    }
    const updated = [...educationList, eduForm];
    setEducationList(updated);
    updateCandidateProfile(candidate.id, { education: updated });
    setShowEduModal(false);
    setEduForm({ degree: '', institution: '', year: '', grade: '' });
    showToast('Education record added!', 'success');
  };

  const handleDeleteEducation = (index) => {
    const updated = educationList.filter((_, i) => i !== index);
    setEducationList(updated);
    updateCandidateProfile(candidate.id, { education: updated });
    showToast('Education record removed.', 'info');
  };

  return (
    <div className="skills-education-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Skills & Education Qualifications</h3>
        <p className="text-muted small mb-0">Highlight your core technical competencies and academic credentials</p>
      </div>

      <div className="row g-4">
        {/* Skills Section */}
        <div className="col-lg-6">
          <div className="card p-4 border rounded-3 bg-white h-100 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Technical Skills</h5>

            {/* Input to add skill */}
            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Add custom skill (e.g. Next.js, GraphQL)"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
              />
              <button onClick={() => handleAddSkill()} className="btn btn-yjk-primary btn-sm">
                Add Skill
              </button>
            </div>

            {/* Current Skills list */}
            <label className="form-label small fw-bold text-muted mb-2">Your Current Skills ({skills.length})</label>
            <div className="d-flex flex-wrap gap-2 mb-4 p-3 bg-light rounded-3 border">
              {skills.map((s, idx) => (
                <span
                  key={idx}
                  className="badge bg-white text-dark border d-flex align-items-center gap-2 py-2 px-3 fw-medium shadow-2xs"
                  style={{ fontSize: '0.85rem' }}
                >
                  <span>{s}</span>
                  <button
                    onClick={() => handleRemoveSkill(s)}
                    className="btn btn-link text-danger p-0 border-0"
                    style={{ fontSize: '0.8rem', lineHeight: 1 }}
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>

            {/* Suggested Popular Skills */}
            <label className="form-label small fw-bold text-muted mb-2">Suggested In-Demand Skills</label>
            <div className="d-flex flex-wrap gap-1">
              {POPULAR_SKILLS.filter(s => !skills.includes(s)).slice(0, 10).map((ps, i) => (
                <button
                  key={i}
                  onClick={() => handleAddSkill(ps)}
                  className="btn btn-outline-secondary btn-sm py-1 px-2"
                  style={{ fontSize: '0.78rem' }}
                >
                  + {ps}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="col-lg-6">
          <div className="card p-4 border rounded-3 bg-white h-100 shadow-xs">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
              <h5 className="fw-bold text-dark mb-0">Academic Education</h5>
              <button onClick={() => setShowEduModal(true)} className="btn btn-yjk-outline-primary btn-sm">
                + Add Degree
              </button>
            </div>

            {educationList.length > 0 ? (
              <div className="d-flex flex-column gap-3">
                {educationList.map((edu, idx) => (
                  <div key={idx} className="p-3 bg-light rounded-3 border position-relative">
                    <button
                      onClick={() => handleDeleteEducation(idx)}
                      className="btn btn-link text-danger position-absolute top-0 end-0 m-2 p-1"
                      title="Delete education"
                    >
                      <i className="bi bi-trash3"></i>
                    </button>
                    <h6 className="fw-bold text-dark mb-1 pe-4">{edu.degree}</h6>
                    <div className="text-secondary small">{edu.institution}</div>
                    <div className="d-flex justify-content-between align-items-center small text-muted mt-2">
                      <span>Years: {edu.year}</span>
                      <span>Grade: {edu.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted small">No degrees recorded yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Add Education Modal */}
      {showEduModal && (
        <>
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15,23,42,0.6)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header border-bottom">
                  <h5 className="modal-title fw-bold fs-6">Add Education Record</h5>
                  <button type="button" className="btn-close" onClick={() => setShowEduModal(false)}></button>
                </div>
                <form onSubmit={handleSaveEducation}>
                  <div className="modal-body p-4">
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Degree / Certification Title</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. B.Tech in Computer Science"
                        value={eduForm.degree}
                        onChange={(e) => setEduForm(prev => ({ ...prev, degree: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Institution / University</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. NIT Karnataka, Surathkal"
                        value={eduForm.institution}
                        onChange={(e) => setEduForm(prev => ({ ...prev, institution: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <label className="form-label small fw-semibold">Year Range</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. 2018 - 2022"
                          value={eduForm.year}
                          onChange={(e) => setEduForm(prev => ({ ...prev, year: e.target.value }))}
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label small fw-semibold">Score / CGPA</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. 8.8 CGPA"
                          value={eduForm.grade}
                          onChange={(e) => setEduForm(prev => ({ ...prev, grade: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer border-top bg-light">
                    <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setShowEduModal(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-yjk-primary btn-sm">
                      Save Record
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
