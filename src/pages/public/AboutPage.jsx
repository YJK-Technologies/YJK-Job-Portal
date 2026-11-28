import React from 'react';
import { Link } from 'react-router-dom';

export const AboutPage = () => {
  return (
    <div className="py-5">
      <div className="container">
        {/* Hero Banner */}
        <div className="text-center mb-5 pb-3">
          <span className="badge bg-teal-subtle text-teal border px-3 py-2 rounded-pill fw-semibold mb-3">
            About YJK Job Portal
          </span>
          <h1 className="fw-extrabold text-dark display-5 mb-3" style={{ letterSpacing: '-0.02em' }}>
            Empowering Careers, Accelerating Enterprise Hiring
          </h1>
          <p className="lead text-secondary mx-auto" style={{ maxWidth: '680px' }}>
            YJK Job Portal is designed to bring transparency, speed, and precision to modern tech and professional recruitment.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="card p-4 p-md-5 border rounded-3 h-100 bg-white shadow-xs">
              <div
                className="rounded-3 p-3 text-primary mb-3 d-inline-flex align-items-center justify-content-center bg-primary-subtle-custom"
                style={{ width: '56px', height: '56px', fontSize: '1.5rem' }}
              >
                <i className="bi bi-compass-fill"></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">Our Mission</h3>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                To empower job seekers with transparent compensation insights, genuine skill-aligned opportunities, and direct access to top engineering teams, while providing recruiters with high-speed applicant filtering and pipeline tools.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 p-md-5 border rounded-3 h-100 bg-white shadow-xs">
              <div
                className="rounded-3 p-3 text-teal mb-3 d-inline-flex align-items-center justify-content-center bg-teal-subtle"
                style={{ width: '56px', height: '56px', fontSize: '1.5rem' }}
              >
                <i className="bi bi-eye-fill"></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">Our Vision</h3>
              <p className="text-secondary" style={{ lineHeight: 1.7 }}>
                To establish an open, verified hiring network where talent acquisition is free of resume spam, phantom listings, and opaque feedback loops, setting a global benchmark for recruitment software architecture.
              </p>
            </div>
          </div>
        </div>

        {/* Platform Pillars */}
        <div className="bg-white p-4 p-md-5 rounded-3 border mb-5 shadow-xs">
          <div className="text-center mb-5">
            <span className="text-uppercase small fw-bold text-primary">Core Architectural Pillars</span>
            <h2 className="fw-bold text-dark">Why YJK Job Portal Stands Out</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="d-flex align-items-start gap-3">
                <div className="rounded p-2 bg-light text-primary fs-4">
                  <i className="bi bi-shield-check"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-2">Verified Employers Only</h6>
                  <p className="text-muted small" style={{ lineHeight: 1.6 }}>
                    Every company undergoes corporate credential checks before posting roles, minimizing fraudulent opportunities.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="d-flex align-items-start gap-3">
                <div className="rounded p-2 bg-light text-teal fs-4">
                  <i className="bi bi-currency-rupee"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-2">Transparent Salary Bands</h6>
                  <p className="text-muted small" style={{ lineHeight: 1.6 }}>
                    We encourage employers to publish concrete compensation brackets so candidates negotiate with complete market context.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="d-flex align-items-start gap-3">
                <div className="rounded p-2 bg-light text-success fs-4">
                  <i className="bi bi-speedometer2"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-2">Real-Time Application Status</h6>
                  <p className="text-muted small" style={{ lineHeight: 1.6 }}>
                    Never wonder what happened to your resume. Every stage from screening to interview is clearly tracked in the portal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center p-5 rounded-3 bg-light border">
          <h3 className="fw-bold text-dark mb-2">Ready to Discover Your Dream Role?</h3>
          <p className="text-muted mb-4">Browse over 1,000+ active positions or register an employer account.</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/jobs" className="btn btn-yjk-primary px-4">
              Search Open Jobs
            </Link>
            <Link to="/register/recruiter" className="btn btn-yjk-secondary px-4">
              Post a Job as Employer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
