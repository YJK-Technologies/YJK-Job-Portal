import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';

export const SeekerProfilePage = () => {
  const { user } = useAuth();
  const { candidates } = useJobs();

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];

  return (
    <div className="seeker-profile-page">
      {/* Header Profile Card */}
      <div className="bg-white p-4 p-md-5 rounded-3 border mb-4 shadow-xs">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-4">
          <div className="d-flex gap-4 align-items-start">
            <div
              className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0 shadow-sm"
              style={{ width: '80px', height: '80px', backgroundColor: user?.avatarBg || 'var(--yjk-primary)', fontSize: '2rem' }}
            >
              {user?.avatar || candidate.avatar}
            </div>

            <div>
              <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                <h2 className="fw-bold text-dark fs-3 mb-0">{user?.fullName || candidate.fullName}</h2>
                <span className="badge bg-teal-subtle text-teal border small">
                  Verified Job Seeker
                </span>
              </div>
              <p className="text-secondary fw-semibold mb-2">{candidate.professionalHeadline}</p>

              <div className="d-flex align-items-center gap-3 text-muted small flex-wrap">
                <span><i className="bi bi-geo-alt me-1 text-primary"></i> {candidate.currentLocation}</span>
                <span><i className="bi bi-envelope me-1 text-teal"></i> {user?.email || candidate.email}</span>
                <span><i className="bi bi-telephone me-1 text-success"></i> {candidate.phone}</span>
                <span><i className="bi bi-briefcase me-1 text-secondary"></i> {candidate.totalExperience} Years Experience</span>
              </div>
            </div>
          </div>

          <div className="d-flex gap-2">
            <Link to="/seeker/edit-profile" className="btn btn-yjk-primary btn-sm px-3">
              <i className="bi bi-pencil me-1"></i> Edit Full Profile
            </Link>
            <Link to="/seeker/resume" className="btn btn-outline-secondary btn-sm px-3">
              <i className="bi bi-file-earmark-pdf me-1"></i> Resume
            </Link>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Summary, Skills, Experience, Education */}
        <div className="col-lg-8">
          {/* Summary */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">About Me / Summary</h5>
            <p className="text-secondary" style={{ lineHeight: 1.7, fontSize: '0.95rem' }}>
              {candidate.profileSummary}
            </p>
          </div>

          {/* Skills */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
              <h5 className="fw-bold text-dark mb-0">Core Technical & Professional Skills</h5>
              <Link to="/seeker/skills-education" className="small text-primary text-decoration-none">
                Manage Skills &rarr;
              </Link>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {candidate.skills?.map((skill, idx) => (
                <span key={idx} className="badge bg-light text-dark border px-3 py-2 fw-medium" style={{ fontSize: '0.85rem' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Employment History */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
              <h5 className="fw-bold text-dark mb-0">Employment History</h5>
              <Link to="/seeker/employment-history" className="small text-primary text-decoration-none">
                Add Role &rarr;
              </Link>
            </div>

            {candidate.employmentHistory?.length > 0 ? (
              <div className="d-flex flex-column gap-3">
                {candidate.employmentHistory.map((role, idx) => (
                  <div key={idx} className="p-3 bg-light rounded-3 border">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <h6 className="fw-bold text-dark mb-0">{role.role}</h6>
                      <span className="badge bg-white text-secondary border small">{role.duration}</span>
                    </div>
                    <span className="text-primary fw-semibold small d-block mb-2">{role.company}</span>
                    <p className="text-secondary small mb-0" style={{ lineHeight: 1.6 }}>{role.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted small">No employment records added yet.</p>
            )}
          </div>

          {/* Education */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
              <h5 className="fw-bold text-dark mb-0">Education & Academic Degrees</h5>
              <Link to="/seeker/skills-education" className="small text-primary text-decoration-none">
                Edit Education &rarr;
              </Link>
            </div>

            {candidate.education?.length > 0 ? (
              <div className="d-flex flex-column gap-3">
                {candidate.education.map((edu, idx) => (
                  <div key={idx} className="p-3 bg-light rounded-3 border">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <h6 className="fw-bold text-dark mb-0">{edu.degree}</h6>
                      <span className="badge bg-white text-secondary border small">{edu.year}</span>
                    </div>
                    <span className="text-secondary small d-block">{edu.institution}</span>
                    <span className="text-muted small d-block">Grade / Score: {edu.grade}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted small">No academic degrees recorded.</p>
            )}
          </div>
        </div>

        {/* Right Column: Preferences, Compensation, Links */}
        <div className="col-lg-4">
          {/* Compensation & Preferences */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <h6 className="fw-bold text-dark border-bottom pb-2 mb-3">Compensation & Preferences</h6>
            <div className="small d-flex flex-column gap-2 text-secondary">
              <div className="d-flex justify-content-between">
                <span className="text-muted">Current Company:</span>
                <strong className="text-dark">{candidate.currentCompany}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Current CTC:</span>
                <strong className="text-dark">{candidate.currentSalary}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Expected CTC:</span>
                <strong className="text-success">{candidate.expectedSalary}</strong>
              </div>
              <div className="border-top pt-2 mt-2">
                <span className="text-muted d-block mb-1">Preferred Locations:</span>
                <div className="d-flex flex-wrap gap-1">
                  {candidate.preferredLocations?.map((loc, i) => (
                    <span key={i} className="badge bg-light text-dark border">{loc}</span>
                  ))}
                </div>
              </div>
              <div className="border-top pt-2 mt-2">
                <span className="text-muted d-block mb-1">Preferred Job Types:</span>
                <div className="d-flex flex-wrap gap-1">
                  {candidate.preferredJobTypes?.map((jt, i) => (
                    <span key={i} className="badge bg-light text-dark border">{jt}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Online Presence & Links */}
          <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
            <h6 className="fw-bold text-dark border-bottom pb-2 mb-3">Online Links & Profiles</h6>
            <div className="d-flex flex-column gap-2 small">
              {candidate.linkedInUrl && (
                <a href={candidate.linkedInUrl} target="_blank" rel="noreferrer" className="d-flex align-items-center gap-2 text-decoration-none text-primary">
                  <i className="bi bi-linkedin fs-5"></i>
                  <span className="text-truncate">LinkedIn Profile</span>
                </a>
              )}
              {candidate.portfolioUrl && (
                <a href={candidate.portfolioUrl} target="_blank" rel="noreferrer" className="d-flex align-items-center gap-2 text-decoration-none text-teal">
                  <i className="bi bi-globe fs-5"></i>
                  <span className="text-truncate">Personal Portfolio</span>
                </a>
              )}
            </div>
          </div>

          {/* Active Resume Card */}
          <div className="bg-white p-4 rounded-3 border shadow-xs">
            <h6 className="fw-bold text-dark mb-2">Default Resume</h6>
            <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3 border mb-3">
              <i className="bi bi-file-earmark-pdf-fill text-danger fs-3"></i>
              <div className="overflow-hidden">
                <div className="fw-semibold text-dark small text-truncate">{candidate.resumeName}</div>
                <div className="text-muted small">{candidate.resumeSize} &bull; {candidate.resumeUpdated}</div>
              </div>
            </div>
            <Link to="/seeker/resume" className="btn btn-yjk-outline-primary btn-sm w-100">
              Manage / Replace Resume
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
