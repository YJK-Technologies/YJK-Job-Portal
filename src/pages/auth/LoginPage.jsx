import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { validateEmail, validatePassword } from '../../utils/validators.js';

export const LoginPage = () => {
  const { login, loginAsDemo, DEMO_ACCOUNTS } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [role, setRole] = useState(searchParams.get('role') || 'seeker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleRoleTab = (selectedRole) => {
    setRole(selectedRole);
    // Autofill with demo account for convenience
    const demo = DEMO_ACCOUNTS[selectedRole];
    if (demo) {
      setEmail(demo.email);
      setPassword('password123');
    }
    setErrors({});
  };

  const handleQuickDemoLogin = (selectedRole) => {
    const user = loginAsDemo(selectedRole);
    showToast(`Signed in as ${user.fullName} (${selectedRole.toUpperCase()})`, 'success', 'Demo Login Successful');
    if (selectedRole === 'seeker') navigate('/seeker/dashboard');
    else if (selectedRole === 'recruiter') navigate('/recruiter/dashboard');
    else if (selectedRole === 'admin') navigate('/admin/dashboard');
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const newErrors = {};

  //   const emailErr = validateEmail(email);
  //   if (emailErr) newErrors.email = emailErr;

  //   const passErr = validatePassword(password);
  //   if (passErr) newErrors.password = passErr;

  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors);
  //     return;
  //   }

  //   setLoading(true);
  //   const res = await login(email, password, role);
  //   setLoading(false);

  //   if (res.success) {
  //     showToast(`Welcome back, ${res.user.fullName}!`, 'success', 'Signed In');
  //     if (res.user.role === 'seeker') navigate('/seeker/dashboard');
  //     else if (res.user.role === 'recruiter') navigate('/recruiter/dashboard');
  //     else if (res.user.role === 'admin') navigate('/admin/dashboard');
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!email.trim() || !password.trim()) {
      setErrors({
        email: !email.trim() ? 'Email or username is required' : '',
        password: !password.trim() ? 'Password is required' : '',
      });
      return;
    }

    setLoading(true);
    try {
      const loggedInUser = await login(email, password);
      showToast(
        `Welcome back, ${loggedInUser.fullName || loggedInUser.name}!`,
        'success',
        'Signed In'
      );

      if (loggedInUser.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (loggedInUser.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        navigate('/seeker/dashboard');
      }
    } catch (err) {
      const msg = err.message || 'Invalid email/username or password.';
      setErrors({ password: msg });
      showToast(msg, 'error', 'Login Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7 col-sm-10">
            {/* Login Card */}
            <div className="card p-4 p-sm-5 border rounded-3 bg-white shadow-sm">
              <div className="text-center mb-4">
                <Link to="/" className="yjk-brand justify-content-center mb-2">
                  <span className="yjk-brand-logo-icon">YJK</span>
                  <span>Job Portal</span>
                </Link>
                <h4 className="fw-bold text-dark mt-2 mb-1">Welcome Back</h4>
                <p className="text-muted small">Sign in to your account or use demo credentials</p>
              </div>

              {/* Role Selection Tabs */}
              <div className="d-flex bg-light p-1 rounded-2 border mb-4">
                <button
                  type="button"
                  className={`btn btn-sm flex-fill fw-semibold ${role === 'seeker' ? 'btn-white shadow-xs text-primary' : 'text-muted border-0'}`}
                  onClick={() => handleRoleTab('seeker')}
                >
                  <i className="bi bi-person me-1"></i> Job Seeker
                </button>
                <button
                  type="button"
                  className={`btn btn-sm flex-fill fw-semibold ${role === 'recruiter' ? 'btn-white shadow-xs text-teal' : 'text-muted border-0'}`}
                  onClick={() => handleRoleTab('recruiter')}
                >
                  <i className="bi bi-briefcase me-1"></i> Recruiter
                </button>
                <button
                  type="button"
                  className={`btn btn-sm flex-fill fw-semibold ${role === 'admin' ? 'btn-white shadow-xs text-danger' : 'text-muted border-0'}`}
                  onClick={() => handleRoleTab('admin')}
                >
                  <i className="bi bi-shield-lock me-1"></i> Admin
                </button>
              </div>

              {/* Quick 1-Click Demo Logins */}
              <div className="mb-4 p-3 bg-light rounded-3 border">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small fw-bold text-dark">One-Click Demo Access</span>
                  <span className="badge bg-warning text-dark small" style={{ fontSize: '0.65rem' }}>SIMULATED</span>
                </div>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('seeker')}
                    className="btn btn-outline-primary btn-sm flex-fill py-1"
                    style={{ fontSize: '0.78rem' }}
                  >
                    Rahul (Seeker)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('recruiter')}
                    className="btn btn-outline-teal btn-sm flex-fill py-1"
                    style={{ fontSize: '0.78rem' }}
                  >
                    Suresh (Recruiter)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('admin')}
                    className="btn btn-outline-danger btn-sm flex-fill py-1"
                    style={{ fontSize: '0.78rem' }}
                  >
                    Pooja (Admin)
                  </button>
                </div>
              </div>

              <div className="position-relative text-center my-3">
                <hr className="text-muted" />
                <span className="position-absolute top-50 start-50 translate-middle bg-white px-2 small text-muted">
                  Or enter credentials
                </span>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label" htmlFor="loginEmail">Email Address</label>
                  <input
                    type="email"
                    id="loginEmail"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <label className="form-label" htmlFor="loginPassword">Password</label>
                    <Link to="/forgot-password" className="small text-decoration-none">
                      Forgot Password?
                    </Link>
                  </div>
                  <div className="input-group">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="loginPassword"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                    {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-yjk-primary w-100 py-2 fw-semibold mt-3"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              {/* Footer */}
              <div className="text-center mt-4 pt-3 border-top small text-muted">
                Don't have an account yet?{' '}
                <Link to="/register/seeker" className="fw-semibold text-primary text-decoration-none">
                  Register as Job Seeker
                </Link>
                {' '}or{' '}
                <Link to="/register/recruiter" className="fw-semibold text-teal text-decoration-none">
                  Employer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};