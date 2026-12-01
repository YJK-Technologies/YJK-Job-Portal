import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { validateEmail, validatePassword, validatePhone, validateRequired } from '../../utils/validators.js';

export const RegisterRecruiterPage = () => {
  const { register } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    designation: '',
    phone: '',
    password: ''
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

    const emailErr = validateEmail(formData.workEmail);
    if (emailErr) newErrors.workEmail = emailErr;

    const compErr = validateRequired(formData.companyName, 'Company name');
    if (compErr) newErrors.companyName = compErr;

    const desigErr = validateRequired(formData.designation, 'Official designation');
    if (desigErr) newErrors.designation = desigErr;

    const phoneErr = validatePhone(formData.phone);
    if (phoneErr) newErrors.phone = phoneErr;

    const passErr = validatePassword(formData.password);
    if (passErr) newErrors.password = passErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix the errors in the employer form.', 'danger');
      return;
    }

    setLoading(true);
    try {
      const res = await register(
        {
          fullName: formData.fullName,
          email: formData.workEmail,
          companyName: formData.companyName,
          designation: formData.designation,
          phone: formData.phone,
          password: formData.password,
        },
        'recruiter'
      );

      if (res && res.success) {
        showToast(
          `Employer account created for ${formData.fullName}! Please sign in to continue.`,
          'success',
          'Employer Registered'
        );
        navigate('/login');
      }
    } catch (err) {
      showToast(err.message || 'Employer registration failed.', 'danger', 'Error');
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
                <h4 className="fw-bold text-dark mt-2 mb-1">Register as Hiring Employer</h4>
                <p className="text-muted small">Post jobs, access verified candidate resumes, and build hiring pipelines</p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label" htmlFor="recruiterFullName">Your Full Name <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      id="recruiterFullName"
                      name="fullName"
                      className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                      placeholder="e.g. Suresh Kumar"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="recruiterWorkEmail">Official Work Email <span className="text-danger">*</span></label>
                    <input
                      type="email"
                      id="recruiterWorkEmail"
                      name="workEmail"
                      className={`form-control ${errors.workEmail ? 'is-invalid' : ''}`}
                      placeholder="e.g. suresh@company.com"
                      value={formData.workEmail}
                      onChange={handleChange}
                    />
                    {errors.workEmail && <div className="invalid-feedback">{errors.workEmail}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="recruiterPhone">Phone Number <span className="text-danger">*</span></label>
                    <input
                      type="tel"
                      id="recruiterPhone"
                      name="phone"
                      className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                      placeholder="e.g. 9840123456"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="recruiterCompanyName">Company / Organization <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      id="recruiterCompanyName"
                      name="companyName"
                      className={`form-control ${errors.companyName ? 'is-invalid' : ''}`}
                      placeholder="e.g. TechNovus Solutions"
                      value={formData.companyName}
                      onChange={handleChange}
                    />
                    {errors.companyName && <div className="invalid-feedback">{errors.companyName}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="recruiterDesignation">Your Designation <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      id="recruiterDesignation"
                      name="designation"
                      className={`form-control ${errors.designation ? 'is-invalid' : ''}`}
                      placeholder="e.g. Talent Acquisition Lead"
                      value={formData.designation}
                      onChange={handleChange}
                    />
                    {errors.designation && <div className="invalid-feedback">{errors.designation}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="recruiterPassword">Password <span className="text-danger">*</span></label>
                    <input
                      type="password"
                      id="recruiterPassword"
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
                      className="btn btn-yjk-secondary w-100 py-2 fw-semibold"
                      disabled={loading}
                    >
                      {loading ? 'Creating Employer Account...' : 'Register Employer Account'}
                    </button>
                  </div>
                </div>
              </form>

              <div className="text-center mt-4 pt-3 border-top small text-muted">
                Already registered?{' '}
                <Link to="/login" className="fw-semibold text-primary text-decoration-none">
                  Sign In
                </Link>
                {' '}| Job Seeker?{' '}
                <Link to="/register/seeker" className="fw-semibold text-primary text-decoration-none">
                  Register as Candidate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
