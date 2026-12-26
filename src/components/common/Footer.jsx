import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext.jsx';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useNotifications();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'danger');
      return;
    }
    showToast('Subscribed to job alerts and career advice newsletter!', 'success', 'Subscribed');
    setEmail('');
  };

  return (
    <footer className="border-top pt-5 pb-4 mt-auto" style={{ backgroundColor: 'var(--yjk-bg-white)', color: 'var(--yjk-text-body-muted)' }}>
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Brand & Info */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="yjk-brand mb-3 d-inline-flex">
              <span className="yjk-brand-logo-icon">YJK</span>
              <span>Job Portal</span>
            </Link>
            <p className="small text-muted mb-3" style={{ maxWidth: '320px', lineHeight: 1.6 }}>
              Enterprise recruitment platform bridging visionary employers with verified top talent. Search 1,000+ opportunities across engineering, product, and leadership.
            </p>
            <div className="d-flex align-items-center gap-3 text-secondary">
              <span className="d-flex align-items-center gap-2 small">
                <i className="bi bi-geo-alt-fill text-primary"></i> Bangalore, India
              </span>
              <span className="d-flex align-items-center gap-2 small">
                <i className="bi bi-envelope-fill text-teal"></i> support@yjkportal.com
              </span>
            </div>
          </div>

          {/* For Job Seekers */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="fw-bold text-dark text-uppercase small mb-3">Job Seekers</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li><Link to="/jobs" className="text-secondary text-decoration-none">Search Jobs</Link></li>
              <li><Link to="/companies" className="text-secondary text-decoration-none">Explore Companies</Link></li>
              <li><Link to="/career-advice" className="text-secondary text-decoration-none">Career Advice</Link></li>
              <li><Link to="/seeker/saved-jobs" className="text-secondary text-decoration-none">Saved Jobs</Link></li>
              <li><Link to="/seeker/applied-jobs" className="text-secondary text-decoration-none">Application Status</Link></li>
            </ul>
          </div>

          {/* For Employers */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="fw-bold text-dark text-uppercase small mb-3">Employers</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li><Link to="/recruiter/post-job" className="text-secondary text-decoration-none">Post a Job</Link></li>
              <li><Link to="/recruiter/applicants" className="text-secondary text-decoration-none">Manage Applicants</Link></li>
              <li><Link to="/recruiter/company-profile" className="text-secondary text-decoration-none">Company Branding</Link></li>
              <li><Link to="/register/recruiter" className="text-secondary text-decoration-none">Recruiter Sign Up</Link></li>
              <li><Link to="/admin/dashboard" className="text-secondary text-decoration-none">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Newsletter & Job Alerts */}
          <div className="col-lg-4 col-md-12">
            <h6 className="fw-bold text-dark text-uppercase small mb-2">Weekly Career Digest</h6>
            <p className="small text-muted mb-3">
              Subscribe to receive weekly curated job vacancies and compensation benchmarks directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="d-flex gap-2">
              <input
                type="email"
                className="form-control form-control-sm"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-yjk-primary btn-sm flex-shrink-0">
                Subscribe
              </button>
            </form>
            <div className="form-text small text-muted mt-2">
              No spam. Unsubscribe at any time.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-top pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small text-muted">
          <div>
            &copy; {new Date().getFullYear()} YJK Job Portal. All rights reserved. Built as an enterprise frontend architecture.
          </div>
          <div className="d-flex gap-3">
            <Link to="/about" className="text-muted text-decoration-none">About</Link>
            <Link to="/contact" className="text-muted text-decoration-none">Contact</Link>
            <span className="text-muted">Privacy Policy</span>
            <span className="text-muted">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
