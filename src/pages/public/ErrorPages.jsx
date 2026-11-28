import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="container py-5 text-center">
      <div className="py-5">
        <h1 className="fw-extrabold display-1 text-primary" style={{ letterSpacing: '-0.04em' }}>
          404
        </h1>
        <h3 className="fw-bold text-dark mb-2">Page Not Found</h3>
        <p className="text-secondary mx-auto mb-4" style={{ maxWidth: '460px' }}>
          The page or resource you are attempting to access does not exist or has been relocated within the YJK Job Portal.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/" className="btn btn-yjk-primary">
            Return to Home
          </Link>
          <Link to="/jobs" className="btn btn-yjk-outline-primary">
            Browse Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export const UnauthorizedPage = () => {
  return (
    <div className="container py-5 text-center">
      <div className="py-5">
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 bg-danger-subtle text-danger"
          style={{ width: '80px', height: '80px', fontSize: '2.5rem' }}
        >
          <i className="bi bi-shield-lock-fill"></i>
        </div>
        <h2 className="fw-bold text-dark mb-2">Access Denied (403)</h2>
        <p className="text-secondary mx-auto mb-4" style={{ maxWidth: '520px' }}>
          You do not possess the required user role permissions to view this administrative dashboard. Please switch to the appropriate role using the Demo Role Switcher above or sign in with authorized credentials.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/" className="btn btn-yjk-outline-primary">
            Go to Home
          </Link>
          <Link to="/login" className="btn btn-yjk-primary">
            Sign In with Different Role
          </Link>
        </div>
      </div>
    </div>
  );
};
