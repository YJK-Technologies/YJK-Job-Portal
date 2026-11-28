import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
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
import { validateRequired } from '../../utils/validators.js';

export const PostJobPage = () => {
  const { user } = useAuth();
  const { createJob } = useJobs();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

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
    skillsString: 'React.js, Node.js, TypeScript, PostgreSQL',
    description: '',
    responsibilitiesString: 'Architect and build responsive user interfaces in React.\nDeliver scalable backend microservices and maintain database schemas.\nMentor junior software engineers and conduct code reviews.',
    qualificationsString: '3+ years of professional full-stack development experience.\nDeep understanding of React hooks and state management.\nProficiency with relational SQL databases.',
    benefitsString: 'Comprehensive health & dental cover for family\nHybrid work flexibility\nAnnual learning allowance of ₹50,000\nGenerous ESOP stock options',
    deadline: '2026-11-30',
    status: 'Active'
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    const titleErr = validateRequired(formData.title, 'Job Title');
    if (titleErr) newErrors.title = titleErr;

    const descErr = validateRequired(formData.description, 'Job Description');
    if (descErr) newErrors.description = descErr;

    const skillsErr = validateRequired(formData.skillsString, 'Required Skills');
    if (skillsErr) newErrors.skillsString = skillsErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please complete all mandatory job fields.', 'danger');
      return;
    }

    setSubmitting(true);
    await new Promise(r => setTimeout(r, 450));

    const parsedSkills = formData.skillsString.split(',').map(s => s.trim()).filter(Boolean);
    const parsedResponsibilities = formData.responsibilitiesString.split('\n').map(s => s.trim()).filter(Boolean);
    const parsedQualifications = formData.qualificationsString.split('\n').map(s => s.trim()).filter(Boolean);
    const parsedBenefits = formData.benefitsString.split('\n').map(s => s.trim()).filter(Boolean);

    const minLpa = (Number(formData.minSalary) / 100000).toFixed(1).replace('.0', '');
    const maxLpa = (Number(formData.maxSalary) / 100000).toFixed(1).replace('.0', '');
    const salaryDisplay = `₹${minLpa} - ₹${maxLpa} LPA`;

    const newJob = createJob({
      title: formData.title,
      companyId: user?.companyId || 'comp-1',
      companyName: user?.companyName || 'TechNovus Solutions',
      recruiterId: user?.id || 'rec-1',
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

    setSubmitting(false);
    showToast(`Job posting "${newJob.title}" published successfully!`, 'success', 'Job Published');
    navigate('/recruiter/manage-jobs');
  };

  return (
    <div className="post-job-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Create New Job Posting</h3>
          <p className="text-muted small mb-0">Publish an opening to reach thousands of verified job seekers</p>
        </div>
        <Link to="/recruiter/manage-jobs" className="btn btn-outline-secondary btn-sm">
          Cancel & Return
        </Link>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs">
        <form onSubmit={handleSubmit} noValidate>
          {/* Section 1: Core Job Details */}
          <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">1. Role Overview</h5>
          <div className="row g-3 mb-4">
            <div className="col-12">
              <label className="form-label" htmlFor="jobTitle">Job Title <span className="text-danger">*</span></label>
              <input
                type="text"
                id="jobTitle"
                name="title"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                placeholder="e.g. Senior Frontend React Developer"
                value={formData.title}
                onChange={handleChange}
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="jobDepartment">Department</label>
              <select
                id="jobDepartment"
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
              <label className="form-label" htmlFor="jobIndustry">Industry</label>
              <select
                id="jobIndustry"
                name="industry"
                className="form-select"
                value={formData.industry}
                onChange={handleChange}
              >
                {INDUSTRIES.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label" htmlFor="jobEmploymentType">Employment Type</label>
              <select
                id="jobEmploymentType"
                name="employmentType"
                className="form-select"
                value={formData.employmentType}
                onChange={handleChange}
              >
                {JOB_TYPES.map(jt => (
                  <option key={jt} value={jt}>{jt}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label" htmlFor="jobWorkMode">Work Mode</label>
              <select
                id="jobWorkMode"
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
              <label className="form-label" htmlFor="jobLocation">Primary Location</label>
              <select
                id="jobLocation"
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
          </div>

          {/* Section 2: Experience & Compensation */}
          <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">2. Experience & Compensation</h5>
          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <label className="form-label" htmlFor="jobMinExp">Min Experience (Yrs)</label>
              <input
                type="number"
                id="jobMinExp"
                name="minExperience"
                className="form-control"
                min="0"
                max="30"
                value={formData.minExperience}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label" htmlFor="jobMaxExp">Max Experience (Yrs)</label>
              <input
                type="number"
                id="jobMaxExp"
                name="maxExperience"
                className="form-control"
                min="0"
                max="30"
                value={formData.maxExperience}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label" htmlFor="jobMinSalary">Min Annual Salary (INR)</label>
              <input
                type="number"
                id="jobMinSalary"
                name="minSalary"
                step="50000"
                className="form-control"
                value={formData.minSalary}
                onChange={handleChange}
              />
              <span className="small text-muted">{formData.minSalary ? `₹${(formData.minSalary / 100000).toFixed(1)} LPA` : ''}</span>
            </div>

            <div className="col-md-3">
              <label className="form-label" htmlFor="jobMaxSalary">Max Annual Salary (INR)</label>
              <input
                type="number"
                id="jobMaxSalary"
                name="maxSalary"
                step="50000"
                className="form-control"
                value={formData.maxSalary}
                onChange={handleChange}
              />
              <span className="small text-muted">{formData.maxSalary ? `₹${(formData.maxSalary / 100000).toFixed(1)} LPA` : ''}</span>
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="jobOpenings">Number of Openings</label>
              <input
                type="number"
                id="jobOpenings"
                name="openings"
                className="form-control"
                min="1"
                max="100"
                value={formData.openings}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="jobEducation">Minimum Education</label>
              <select
                id="jobEducation"
                name="education"
                className="form-select"
                value={formData.education}
                onChange={handleChange}
              >
                {EDUCATION_LEVELS.filter(e => e !== 'Any Education').map(edu => (
                  <option key={edu} value={edu}>{edu}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Section 3: Requirements & Skills */}
          <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">3. Skills & Job Description</h5>
          <div className="row g-3 mb-4">
            <div className="col-12">
              <label className="form-label" htmlFor="jobSkills">Required Skills (Comma separated) <span className="text-danger">*</span></label>
              <input
                type="text"
                id="jobSkills"
                name="skillsString"
                className={`form-control ${errors.skillsString ? 'is-invalid' : ''}`}
                placeholder="e.g. React.js, TypeScript, PostgreSQL, AWS"
                value={formData.skillsString}
                onChange={handleChange}
              />
              {errors.skillsString && <div className="invalid-feedback">{errors.skillsString}</div>}
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="jobDesc">Job Description Summary <span className="text-danger">*</span></label>
              <textarea
                id="jobDesc"
                name="description"
                rows="4"
                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                placeholder="Describe team mission, technical objectives, and role context..."
                value={formData.description}
                onChange={handleChange}
              ></textarea>
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="jobResp">Key Responsibilities (One per line)</label>
              <textarea
                id="jobResp"
                name="responsibilitiesString"
                rows="4"
                className="form-control"
                value={formData.responsibilitiesString}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="jobQual">Qualifications & Technical Experience (One per line)</label>
              <textarea
                id="jobQual"
                name="qualificationsString"
                rows="4"
                className="form-control"
                value={formData.qualificationsString}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="jobBen">Perks & Benefits (One per line)</label>
              <textarea
                id="jobBen"
                name="benefitsString"
                rows="3"
                className="form-control"
                value={formData.benefitsString}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          {/* Section 4: Publishing Settings */}
          <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">4. Posting Status & Deadline</h5>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label" htmlFor="jobDeadline">Application Deadline</label>
              <input
                type="date"
                id="jobDeadline"
                name="deadline"
                className="form-control"
                value={formData.deadline}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="jobStatus">Initial Status</label>
              <select
                id="jobStatus"
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active (Publish Live Immediately)</option>
                <option value="Draft">Draft (Keep Private for Now)</option>
                <option value="Pending Approval">Submit to Admin Approval Queue</option>
              </select>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 pt-3 border-top">
            <Link to="/recruiter/manage-jobs" className="btn btn-outline-secondary px-4">
              Cancel
            </Link>
            <button
              type="submit"
              className="btn btn-yjk-secondary px-4 fw-semibold"
              disabled={submitting}
            >
              {submitting ? 'Publishing Job Opening...' : 'Publish Job Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
