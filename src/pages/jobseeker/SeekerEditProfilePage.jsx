import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { LOCATIONS } from '../../data/categoriesSkillsData.js';
import { validateEmail, validatePhone, validateRequired } from '../../utils/validators.js';

export const SeekerEditProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const { candidates, updateCandidateProfile } = useJobs();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];

  const [formData, setFormData] = useState({
    fullName: user?.fullName || candidate.fullName,
    phone: candidate.phone,
    currentLocation: candidate.currentLocation,
    professionalHeadline: candidate.professionalHeadline,
    profileSummary: candidate.profileSummary,
    totalExperience: candidate.totalExperience,
    currentCompany: candidate.currentCompany,
    currentSalary: candidate.currentSalary,
    expectedSalary: candidate.expectedSalary,
    portfolioUrl: candidate.portfolioUrl || '',
    linkedInUrl: candidate.linkedInUrl || ''
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    const nameErr = validateRequired(formData.fullName, 'Full name');
    if (nameErr) newErrors.fullName = nameErr;

    const phoneErr = validatePhone(formData.phone);
    if (phoneErr) newErrors.phone = phoneErr;

    const headErr = validateRequired(formData.professionalHeadline, 'Headline');
    if (headErr) newErrors.professionalHeadline = headErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix required validation errors.', 'danger');
      return;
    }

    setSaving(true);
    await new Promise(r => setTimeout(r, 400));

    // Update candidate in JobContext & AuthContext
    updateCandidateProfile(candidate.id, {
      ...formData,
      totalExperience: Number(formData.totalExperience) || 0
    });

    updateProfile({
      fullName: formData.fullName,
      headline: formData.professionalHeadline,
      location: formData.currentLocation
    });

    setSaving(false);
    showToast('Your candidate profile has been updated successfully!', 'success', 'Profile Saved');
    navigate('/seeker/profile');
  };

  return (
    <div className="seeker-edit-profile py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Edit Professional Profile</h3>
          <p className="text-muted small mb-0">Update your public contact info, headline, and career details</p>
        </div>
        <Link to="/seeker/profile" className="btn btn-outline-secondary btn-sm">
          &larr; Back to Profile
        </Link>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs">
        <form onSubmit={handleSubmit} noValidate>
          {/* Basic Info */}
          <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Basic Information</h5>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label" htmlFor="editFullName">Full Name <span className="text-danger">*</span></label>
              <input
                type="text"
                id="editFullName"
                name="fullName"
                className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="editPhone">Contact Number <span className="text-danger">*</span></label>
              <input
                type="tel"
                id="editPhone"
                name="phone"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="editLocation">Current Location</label>
              <select
                id="editLocation"
                name="currentLocation"
                className="form-select"
                value={formData.currentLocation}
                onChange={handleChange}
              >
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="editExperience">Total Experience (Years)</label>
              <input
                type="number"
                id="editExperience"
                name="totalExperience"
                className="form-control"
                min="0"
                max="50"
                value={formData.totalExperience}
                onChange={handleChange}
              />
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="editHeadline">Professional Headline <span className="text-danger">*</span></label>
              <input
                type="text"
                id="editHeadline"
                name="professionalHeadline"
                className={`form-control ${errors.professionalHeadline ? 'is-invalid' : ''}`}
                placeholder="e.g. Senior Full Stack React & Node Engineer | 6 Yrs Exp"
                value={formData.professionalHeadline}
                onChange={handleChange}
              />
              {errors.professionalHeadline && <div className="invalid-feedback">{errors.professionalHeadline}</div>}
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="editSummary">Profile Summary</label>
              <textarea
                id="editSummary"
                name="profileSummary"
                rows="4"
                className="form-control"
                placeholder="Brief synopsis of your technical capabilities, career highlights, and impact..."
                value={formData.profileSummary}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          {/* Current Employment & Compensation */}
          <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Employment & Compensation Details</h5>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <label className="form-label" htmlFor="editCurrentCompany">Current Employer</label>
              <input
                type="text"
                id="editCurrentCompany"
                name="currentCompany"
                className="form-control"
                value={formData.currentCompany}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label" htmlFor="editCurrentSalary">Current CTC</label>
              <input
                type="text"
                id="editCurrentSalary"
                name="currentSalary"
                className="form-control"
                placeholder="e.g. ₹22,00,000 PA"
                value={formData.currentSalary}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label" htmlFor="editExpectedSalary">Expected CTC</label>
              <input
                type="text"
                id="editExpectedSalary"
                name="expectedSalary"
                className="form-control"
                placeholder="e.g. ₹28,00,000 PA"
                value={formData.expectedSalary}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Social Links */}
          <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Online Links</h5>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label" htmlFor="editPortfolioUrl">Portfolio / Personal Website</label>
              <input
                type="url"
                id="editPortfolioUrl"
                name="portfolioUrl"
                className="form-control"
                placeholder="https://yourname.dev"
                value={formData.portfolioUrl}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="editLinkedInUrl">LinkedIn Profile URL</label>
              <input
                type="url"
                id="editLinkedInUrl"
                name="linkedInUrl"
                className="form-control"
                placeholder="https://linkedin.com/in/username"
                value={formData.linkedInUrl}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="d-flex justify-content-end gap-2 pt-3 border-top">
            <Link to="/seeker/profile" className="btn btn-outline-secondary px-4">
              Cancel
            </Link>
            <button type="submit" className="btn btn-yjk-primary px-4 fw-semibold" disabled={saving}>
              {saving ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
