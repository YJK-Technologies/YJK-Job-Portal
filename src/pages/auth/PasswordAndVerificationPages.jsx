import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { validateEmail, validatePassword } from '../../utils/validators.js';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { showToast } = useNotifications();

  const handleSend = async (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    setSent(true);
    showToast('Simulated password reset instructions sent to your email!', 'info', 'Email Dispatched');
  };

  return (
    <div className="py-5" style={{ minHeight: '75vh' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="card p-4 p-sm-5 border rounded-3 bg-white shadow-sm">
              <div className="text-center mb-4">
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 bg-primary-subtle-custom text-primary"
                  style={{ width: '56px', height: '56px', fontSize: '1.4rem' }}
                >
                  <i className="bi bi-key-fill"></i>
                </div>
                <h4 className="fw-bold text-dark">Password Recovery</h4>
                <p className="text-muted small">
                  Enter your registered email address and we'll send you a password reset simulation link.
                </p>
              </div>

              {sent ? (
                <div className="text-center">
                  <div className="alert alert-success small mb-4">
                    <i className="bi bi-envelope-check-fill me-2"></i>
                    A simulated password reset email has been dispatched to <strong>{email}</strong>.
                  </div>
                  <Link to="/reset-password" className="btn btn-yjk-primary w-100 mb-3">
                    Proceed to Reset Password Screen &rarr;
                  </Link>
                  <button onClick={() => setSent(false)} className="btn btn-link text-muted small p-0">
                    Try different email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSend}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="recoveryEmail">Registered Email</label>
                    <input
                      type="email"
                      id="recoveryEmail"
                      className={`form-control ${error ? 'is-invalid' : ''}`}
                      placeholder="e.g. seeker@yjkportal.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {error && <div className="invalid-feedback">{error}</div>}
                  </div>

                  <button type="submit" className="btn btn-yjk-primary w-100 py-2 fw-semibold mb-3" disabled={loading}>
                    {loading ? 'Sending Instructions...' : 'Send Recovery Link'}
                  </button>

                  <div className="text-center small">
                    <Link to="/login" className="text-decoration-none">
                      &larr; Back to Login
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ResetPasswordPage = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useNotifications();

  const handleReset = async (e) => {
    e.preventDefault();
    const passErr = validatePassword(password);
    if (passErr) {
      setError(passErr);
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    setSuccess(true);
    showToast('Your password has been successfully reset in the demo!', 'success', 'Password Updated');
  };

  return (
    <div className="py-5" style={{ minHeight: '75vh' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="card p-4 p-sm-5 border rounded-3 bg-white shadow-sm">
              <div className="text-center mb-4">
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 bg-teal-subtle text-teal"
                  style={{ width: '56px', height: '56px', fontSize: '1.4rem' }}
                >
                  <i className="bi bi-shield-lock-fill"></i>
                </div>
                <h4 className="fw-bold text-dark">Set New Password</h4>
                <p className="text-muted small">Choose a secure password for your YJK Portal account</p>
              </div>

              {success ? (
                <div className="text-center">
                  <div className="alert alert-success small mb-4">
                    Your password has been updated. You can now log into your account.
                  </div>
                  <Link to="/login" className="btn btn-yjk-primary w-100">
                    Sign In with New Password
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleReset}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="newPassword">New Password</label>
                    <input
                      type="password"
                      id="newPassword"
                      className={`form-control ${error ? 'is-invalid' : ''}`}
                      placeholder="Minimum 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="confirmNewPassword">Confirm New Password</label>
                    <input
                      type="password"
                      id="confirmNewPassword"
                      className={`form-control ${error ? 'is-invalid' : ''}`}
                      placeholder="Re-enter new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    {error && <div className="invalid-feedback d-block">{error}</div>}
                  </div>

                  <button type="submit" className="btn btn-yjk-primary w-100 py-2 fw-semibold mb-3" disabled={loading}>
                    {loading ? 'Updating Password...' : 'Reset Password'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const VerifyEmailPage = () => {
  const [verified, setVerified] = useState(false);
  const [resending, setResending] = useState(false);
  const { showToast } = useNotifications();

  const handleResend = async () => {
    setResending(true);
    await new Promise(r => setTimeout(r, 600));
    setResending(false);
    showToast('Simulated verification token re-dispatched to your inbox!', 'info', 'Verification Email');
  };

  return (
    <div className="py-5" style={{ minHeight: '75vh' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="card p-4 p-sm-5 border rounded-3 bg-white text-center shadow-sm">
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 bg-info-subtle text-info-emphasis"
                style={{ width: '64px', height: '64px', fontSize: '1.6rem' }}
              >
                <i className="bi bi-envelope-check"></i>
              </div>

              <h4 className="fw-bold text-dark mb-2">Email Verification</h4>
              <p className="text-secondary small mb-4">
                We've simulated sending a 6-digit verification link to your registered email address to activate all portal capabilities.
              </p>

              {verified ? (
                <div className="alert alert-success small mb-4">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  Your email has been verified successfully!
                  <div className="mt-3">
                    <Link to="/seeker/dashboard" className="btn btn-yjk-primary btn-sm">
                      Go to Dashboard
                    </Link>
                  </div>
                </div>
              ) : (
                <div>
                  <button
                    onClick={() => {
                      setVerified(true);
                      showToast('Email verified in simulated session!', 'success');
                    }}
                    className="btn btn-yjk-primary w-100 mb-3"
                  >
                    Simulate "Click Email Verification Link"
                  </button>

                  <button
                    onClick={handleResend}
                    className="btn btn-outline-secondary btn-sm w-100"
                    disabled={resending}
                  >
                    {resending ? 'Resending...' : 'Resend Verification Email'}
                  </button>
                </div>
              )}

              <div className="mt-4 pt-3 border-top small text-muted">
                <Link to="/" className="text-decoration-none">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
