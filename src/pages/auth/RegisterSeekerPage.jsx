import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { validateEmail, validatePassword, validatePhone, validateRequired } from '../../utils/validators.js';
import { LOCATIONS } from '../../data/categoriesSkillsData.js';

export const RegisterSeekerPage = () => {
  const { register } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentLocation: 'Bangalore, India',
    professionalHeadline: '',
    password: '',
    experience: 'Fresher (0-1 yrs)'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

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

    const emailErr = validateEmail(formData.email);
    if (emailErr) newErrors.email = emailErr;

    const phoneErr = validatePhone(formData.phone);
    if (phoneErr) newErrors.phone = phoneErr;

    const passErr = validatePassword(formData.password);
    if (passErr) newErrors.password = passErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix the validation errors.', 'danger');
      return;
    }

    setLoading(true);
    try {
      const res = await register(
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          location: formData.currentLocation,
          experience: formData.experience,
          headline: formData.professionalHeadline || 'Software Engineer',
        },
        'seeker'
      );

      if (res && res.success) {
        showToast(
          `Account created for ${formData.fullName}! Please sign in to continue.`,
          'success',
          'Registration Successful'
        );
        navigate('/login');
      }
    } catch (err) {
      showToast(err.message || 'Registration failed.', 'danger', 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card p-4 p-sm-5 border rounded-3 bg-white shadow-sm">
              <div className="text-center mb-4">
                <Link to="/" className="yjk-brand justify-content-center mb-2">
                  <span className="yjk-brand-logo-icon">YJK</span>
                  <span>Job Portal</span>
                </Link>
                <h4 className="fw-bold text-dark mt-2 mb-1">Create Job Seeker Account</h4>
                <p className="text-muted small">Access 1,000+ top tech jobs, save roles, and track applications</p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label" htmlFor="seekerFullName">Full Name <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      id="seekerFullName"
                      name="fullName"
                      className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="seekerEmail">Email Address <span className="text-danger">*</span></label>
                    <input
                      type="email"
                      id="seekerEmail"
                      name="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="e.g. rahul@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="seekerPhone">Mobile Number <span className="text-danger">*</span></label>
                    <input
                      type="tel"
                      id="seekerPhone"
                      name="phone"
                      className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="seekerLocation">Current City</label>
                    <select
                      id="seekerLocation"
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
                    <label className="form-label" htmlFor="seekerExperience">Experience Level</label>
                    <select
                      id="seekerExperience"
                      name="experience"
                      className="form-select"
                      value={formData.experience}
                      onChange={handleChange}
                    >
                      <option value="Fresher (0-1 yrs)">Fresher (0-1 yrs)</option>
                      <option value="Junior (1-3 yrs)">Junior (1-3 yrs)</option>
                      <option value="Mid-Level (3-6 yrs)">Mid-Level (3-6 yrs)</option>
                      <option value="Senior (6-10 yrs)">Senior (6-10 yrs)</option>
                      <option value="Lead (10+ yrs)">Lead (10+ yrs)</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="seekerHeadline">Professional Headline</label>
                    <input
                      type="text"
                      id="seekerHeadline"
                      name="professionalHeadline"
                      className="form-control"
                      placeholder="e.g. Full Stack React & Node Developer | 4 Yrs Exp"
                      value={formData.professionalHeadline}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="seekerPassword">Set Password <span className="text-danger">*</span></label>
                    <input
                      type="password"
                      id="seekerPassword"
                      name="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      placeholder="Minimum 6 characters"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn btn-yjk-primary w-100 py-2 fw-semibold"
                      disabled={loading}
                    >
                      {loading ? 'Creating Candidate Profile...' : 'Complete Registration'}
                    </button>
                  </div>
                </div>
              </form>

              <div className="text-center mt-4 pt-3 border-top small text-muted">
                Already registered?{' '}
                <Link to="/login" className="fw-semibold text-primary text-decoration-none">
                  Sign In Here
                </Link>
                {' '}| Hiring talent?{' '}
                <Link to="/register/recruiter" className="fw-semibold text-teal text-decoration-none">
                  Register as Employer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
