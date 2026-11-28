import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { validateResumeFile } from '../../utils/validators.js';

export const ResumeManagementPage = () => {
  const { user } = useAuth();
  const { candidates, updateCandidateProfile } = useJobs();
  const { showToast } = useNotifications();

  const candidate = candidates.find(c => c.id === user?.id) || candidates[0];

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setErrorMessage('');
    if (!file) return;

    const validationError = validateResumeFile(file);
    if (validationError) {
      setErrorMessage(validationError);
      showToast(validationError, 'danger', 'Invalid File');
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  const handleSimulateUpload = () => {
    if (!selectedFile) {
      setErrorMessage('Please select a file to upload.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(10);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);

          // Update candidate profile state
          const fileSizeKb = Math.round(selectedFile.size / 1024);
          const formattedSize = fileSizeKb > 1024 ? `${(fileSizeKb / 1024).toFixed(1)} MB` : `${fileSizeKb} KB`;
          const today = new Date().toISOString().split('T')[0];

          updateCandidateProfile(candidate.id, {
            resumeName: selectedFile.name,
            resumeSize: formattedSize,
            resumeUpdated: today
          });

          showToast(`Resume "${selectedFile.name}" simulated upload complete!`, 'success', 'Resume Uploaded');
          setSelectedFile(null);
          setUploadProgress(0);
          return 100;
        }
        return prev + 25;
      });
    }, 250);
  };

  const handleRemoveResume = () => {
    if (window.confirm('Are you sure you want to remove your uploaded resume?')) {
      updateCandidateProfile(candidate.id, {
        resumeName: 'No Resume Uploaded',
        resumeSize: '0 KB',
        resumeUpdated: 'Never'
      });
      showToast('Resume removed from demo profile.', 'info', 'Resume Removed');
    }
  };

  const handleDownloadDemo = () => {
    // Generate a downloadable text blob simulation
    const dummyContent = `=====================================================
${user?.fullName || candidate.fullName} - Resume
Headline: ${candidate.professionalHeadline}
Location: ${candidate.currentLocation}
Email: ${user?.email || candidate.email} | Phone: ${candidate.phone}
=====================================================
SUMMARY:
${candidate.profileSummary}

CORE SKILLS:
${candidate.skills?.join(', ')}

EXPERIENCE:
${candidate.employmentHistory?.map(e => `${e.role} at ${e.company} (${e.duration})\n${e.description}`).join('\n\n')}

EDUCATION:
${candidate.education?.map(ed => `${ed.degree} - ${ed.institution} (${ed.year}) Grade: ${ed.grade}`).join('\n')}
=====================================================
Generated from YJK Job Portal Demo
=====================================================`;

    const blob = new Blob([dummyContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = candidate.resumeName.replace('.pdf', '.txt') || 'resume_demo.txt';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Demo resume downloaded locally.', 'success');
  };

  return (
    <div className="resume-management-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Resume Management</h3>
        <p className="text-muted small mb-0">
          Manage your uploaded CV, test file attachments, and view ATS compatibility status
        </p>
      </div>

      {/* Demo Notice Banner */}
      <div className="alert alert-info d-flex align-items-center gap-2 mb-4 py-2 small" role="alert">
        <i className="bi bi-info-circle-fill fs-5 text-primary flex-shrink-0"></i>
        <div>
          <strong>Frontend Demonstration Mode:</strong> Resumes uploaded here are processed and validated in your browser session using localStorage. Files are not sent to external production servers until backend integration is connected.
        </div>
      </div>

      <div className="row g-4">
        {/* Active Resume Card */}
        <div className="col-lg-6">
          <div className="card p-4 border rounded-3 bg-white h-100 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Current Active Resume</h5>

            {candidate.resumeName !== 'No Resume Uploaded' ? (
              <div>
                <div className="d-flex align-items-start gap-3 p-3 bg-light rounded-3 border mb-3">
                  <div className="rounded p-3 text-danger bg-danger-subtle fs-2">
                    <i className="bi bi-file-earmark-pdf-fill"></i>
                  </div>
                  <div className="flex-grow-1 overflow-hidden">
                    <h6 className="fw-bold text-dark text-truncate mb-1">{candidate.resumeName}</h6>
                    <div className="text-muted small mb-2">
                      <span>Size: {candidate.resumeSize}</span> &bull; <span>Updated: {candidate.resumeUpdated}</span>
                    </div>
                    <span className="badge bg-success-subtle text-success border border-success-subtle small">
                      <i className="bi bi-check2-circle me-1"></i> ATS Readable
                    </span>
                  </div>
                </div>

                <div className="d-flex gap-2 flex-wrap">
                  <button onClick={handleDownloadDemo} className="btn btn-yjk-outline-primary btn-sm flex-fill">
                    <i className="bi bi-download me-1"></i> Download Demo CV
                  </button>
                  <button onClick={handleRemoveResume} className="btn btn-outline-danger btn-sm">
                    <i className="bi bi-trash3 me-1"></i> Remove
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-5 text-muted small">
                <i className="bi bi-file-earmark-x display-5 text-muted d-block mb-2"></i>
                No resume currently attached to your profile.
              </div>
            )}
          </div>
        </div>

        {/* Upload Simulation Card */}
        <div className="col-lg-6">
          <div className="card p-4 border rounded-3 bg-white h-100 shadow-xs">
            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">Upload New Resume</h5>

            <div className="mb-3">
              <label className="form-label small fw-semibold text-dark">
                Select PDF or DOCX file (Max 5MB)
              </label>
              <input
                type="file"
                className={`form-control ${errorMessage ? 'is-invalid' : ''}`}
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                disabled={isUploading}
              />
              {errorMessage && <div className="invalid-feedback d-block">{errorMessage}</div>}
              <div className="form-text small text-muted">
                Supported formats: PDF, DOC, DOCX. Ensure your document uses single-column formatting.
              </div>
            </div>

            {selectedFile && (
              <div className="p-3 bg-light rounded-3 border mb-3 small">
                <div className="d-flex justify-content-between mb-1">
                  <strong>Ready to upload:</strong>
                  <span className="text-muted">{Math.round(selectedFile.size / 1024)} KB</span>
                </div>
                <div className="text-truncate text-secondary">{selectedFile.name}</div>
              </div>
            )}

            {isUploading && (
              <div className="mb-3">
                <div className="d-flex justify-content-between small text-muted mb-1">
                  <span>Uploading & Parsing Resume...</span>
                  <span className="fw-bold text-primary">{uploadProgress}%</span>
                </div>
                <div className="progress" style={{ height: '6px' }}>
                  <div
                    className="progress-bar progress-bar-striped progress-bar-animated bg-primary"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <button
              onClick={handleSimulateUpload}
              className="btn btn-yjk-primary btn-sm w-100 py-2 fw-semibold"
              disabled={!selectedFile || isUploading}
            >
              {isUploading ? 'Processing File...' : 'Upload & Set as Active Resume'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
