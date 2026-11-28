import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import {
  DEPARTMENTS,
  INDUSTRIES,
  WORK_MODES,
  JOB_TYPES,
  LOCATIONS,
  EDUCATION_LEVELS
} from '../../data/categoriesSkillsData.js';

export const EditJobPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, updateJob } = useJobs();
  const { showToast } = useNotifications();

  const targetJob = jobs.find(j => j.id === id);

  const [formData, setFormData] = useState({
    title: '',
    department: 'Engineering',
    industry: 'Information Technology',
    employmentType: 'Full-time',
    workMode: 'Hybrid',
    location: 'Bangalore, India',
    minExperience: 3,
    maxExperience: 6,
    minSalary: 1500000,
    maxSalary: 2500000,
    openings: 2,
    education: "Bachelor's Degree (B.Tech / B.E / B.Sc / BCA)",
    skillsString: '',
    description: '',
    responsibilitiesString: '',
    qualificationsString: '',
    benefitsString: '',
    deadline: '',
    status: 'Active'
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (targetJob) {
      setFormData({
        title: targetJob.title || '',
        department: targetJob.department || 'Engineering',
        industry: targetJob.industry || 'Information Technology',
        employmentType: targetJob.jobType || 'Full-time',
        workMode: targetJob.workMode || 'Hybrid',
        location: targetJob.location || 'Bangalore, India',
        minExperience: targetJob.minExperience || 0,
        maxExperience: targetJob.maxExperience || 5,
        minSalary: targetJob.minSalary || 0,
        maxSalary: targetJob.maxSalary || 0,
        openings: targetJob.openings || 1,
        education: targetJob.education || "Bachelor's Degree",
        skillsString: (targetJob.skills || []).join(', '),
        description: targetJob.description || '',
        responsibilitiesString: (targetJob.responsibilities || []).join('\n'),
        qualificationsString: (targetJob.qualifications || []).join('\n'),
        benefitsString: (targetJob.benefits || []).join('\n'),
        deadline: targetJob.deadline || '',
        status: targetJob.status || 'Active'
      });
    }
  }, [targetJob]);

  if (!targetJob) {
    return (
      <div className="container py-5 text-center">
        <h4 className="fw-bold text-dark">Job Not Found</h4>
        <Link to="/recruiter/manage-jobs" className="btn btn-yjk-primary mt-2">
          Return to Manage Jobs
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));

    const parsedSkills = formData.skillsString.split(',').map(s => s.trim()).filter(Boolean);
    const parsedResponsibilities = formData.responsibilitiesString.split('\n').map(s => s.trim()).filter(Boolean);
    const parsedQualifications = formData.qualificationsString.split('\n').map(s => s.trim()).filter(Boolean);
    const parsedBenefits = formData.benefitsString.split('\n').map(s => s.trim()).filter(Boolean);

    const minLpa = (Number(formData.minSalary) / 100000).toFixed(1).replace('.0', '');
    const maxLpa = (Number(formData.maxSalary) / 100000).toFixed(1).replace('.0', '');
    const salaryDisplay = `₹${minLpa} - ₹${maxLpa} LPA`;

    updateJob(targetJob.id, {
      title: formData.title,
      department: formData.department,
      industry: formData.industry,
      jobType: formData.employmentType,
      workMode: formData.workMode,
      location: formData.location,
      minExperience: Number(formData.minExperience),
      maxExperience: Number(formData.maxExperience),
      minSalary: Number(formData.minSalary),
      maxSalary: Number(formData.maxSalary),
      salaryDisplay,
      openings: Number(formData.openings) || 1,
      education: formData.education,
      skills: parsedSkills,
      description: formData.description,
      responsibilities: parsedResponsibilities,
      qualifications: parsedQualifications,
      benefits: parsedBenefits,
      deadline: formData.deadline,
      status: formData.status
    });

    setSaving(false);
    showToast(`Job listing "${formData.title}" updated successfully!`, 'success', 'Changes Saved');
    navigate('/recruiter/manage-jobs');
  };

  return (
    <div className="edit-job-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Edit Job Posting</h3>
          <p className="text-muted small mb-0">Update listing description, requirements, or status</p>
        </div>
        <Link to="/recruiter/manage-jobs" className="btn btn-outline-secondary btn-sm">
          &larr; Back to Manage Jobs
        </Link>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs">
        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-4">
            <div className="col-12">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobTitle">Job Title</label>
              <input
                type="text"
                id="editJobTitle"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobDept">Department</label>
              <select
                id="editJobDept"
                name="department"
                className="form-select"
                value={formData.department}
                onChange={handleChange}
              >
                {DEPARTMENTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobStatus">Status</label>
              <select
                id="editJobStatus"
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Closed">Closed</option>
                <option value="Draft">Draft</option>
                <option value="Pending Approval">Pending Approval</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobWorkMode">Work Mode</label>
              <select
                id="editJobWorkMode"
                name="workMode"
                className="form-select"
                value={formData.workMode}
                onChange={handleChange}
              >
                {WORK_MODES.map(wm => (
                  <option key={wm} value={wm}>{wm}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobLoc">Location</label>
              <select
                id="editJobLoc"
                name="location"
                className="form-select"
                value={formData.location}
                onChange={handleChange}
              >
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobOpenings">Openings</label>
              <input
                type="number"
                id="editJobOpenings"
                name="openings"
                className="form-control"
                value={formData.openings}
                onChange={handleChange}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobSkills">Required Skills (Comma separated)</label>
              <input
                type="text"
                id="editJobSkills"
                name="skillsString"
                className="form-control"
                value={formData.skillsString}
                onChange={handleChange}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small text-dark" htmlFor="editJobDesc">Job Description</label>
              <textarea
                id="editJobDesc"
                name="description"
                rows="4"
                className="form-control"
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 pt-3 border-top">
            <Link to="/recruiter/manage-jobs" className="btn btn-outline-secondary px-4">
              Cancel
            </Link>
            <button type="submit" className="btn btn-yjk-primary px-4 fw-semibold" disabled={saving}>
              {saving ? 'Saving...' : 'Update Job Posting'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
