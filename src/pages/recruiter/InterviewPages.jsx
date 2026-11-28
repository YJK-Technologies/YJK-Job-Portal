import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useJobs } from '../../context/JobContext.jsx';
import { useNotifications } from '../../context/NotificationContext.jsx';

export const ScheduleInterviewPage = () => {
  const { user } = useAuth();
  const { jobs, applications, candidates, scheduleInterview } = useJobs();
  const { showToast, addNotification } = useNotifications();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const candidateIdParam = searchParams.get('candidateId');
  const jobIdParam = searchParams.get('jobId');
  const appIdParam = searchParams.get('appId');

  const recruiterId = user?.id || 'rec-1';
  const myJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);

  // Available applications that can be scheduled
  const myApps = applications.filter(a => a.recruiterId === recruiterId || myJobs.some(j => j.id === a.jobId));

  const [selectedAppId, setSelectedAppId] = useState(appIdParam || (myApps[0]?.id || ''));
  const [date, setDate] = useState('2026-10-20');
  const [time, setTime] = useState('15:00 IST');
  const [mode, setMode] = useState('Video Call (Google Meet)');
  const [meetingLink, setMeetingLink] = useState('https://meet.google.com/yjk-interview-loop');
  const [interviewer, setInterviewer] = useState('Suresh Kumar & Principal Engineer');
  const [notes, setNotes] = useState('System architecture evaluation: data models, real-time message pipelines, and React vitals.');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAppId) {
      showToast('Please select a candidate application.', 'warning');
      return;
    }

    setSubmitting(true);
    await new Promise(r => setTimeout(r, 450));

    const selectedApp = applications.find(a => a.id === selectedAppId);

    scheduleInterview(selectedAppId, {
      date,
      time,
      mode,
      meetingLink,
      interviewer,
      notes
    });

    // Notify candidate
    addNotification({
      recipientRole: 'seeker',
      userId: selectedApp?.candidateId,
      title: 'Interview Loop Confirmed',
      message: `${selectedApp?.companyName || 'Recruiter'} scheduled an interview for "${selectedApp?.jobTitle}" on ${date} at ${time}.`,
      type: 'interview',
      link: '/seeker/interviews'
    });

    setSubmitting(false);
    showToast(`Interview confirmed for ${selectedApp?.candidateName}!`, 'success', 'Interview Scheduled');
    navigate('/recruiter/interviews');
  };

  return (
    <div className="schedule-interview-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Schedule Candidate Interview</h3>
          <p className="text-muted small mb-0">Set up calendar loops, conference coordinates, and preparation rubrics</p>
        </div>
        <Link to="/recruiter/interviews" className="btn btn-outline-secondary btn-sm">
          &larr; View Calendar
        </Link>
      </div>

      <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs" style={{ maxWidth: '780px' }}>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label fw-bold small text-dark" htmlFor="interviewApp">
                Select Candidate & Target Position <span className="text-danger">*</span>
              </label>
              <select
                id="interviewApp"
                className="form-select"
                value={selectedAppId}
                onChange={(e) => setSelectedAppId(e.target.value)}
                required
              >
                {myApps.map(a => (
                  <option key={a.id} value={a.id}>
                    {a.candidateName} &mdash; {a.jobTitle} (Current Status: {a.status})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small text-dark" htmlFor="interviewDate">
                Interview Date <span className="text-danger">*</span>
              </label>
              <input
                type="date"
                id="interviewDate"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small text-dark" htmlFor="interviewTime">
                Time Slot <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="interviewTime"
                className="form-control"
                placeholder="e.g. 14:30 IST or 3:00 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small text-dark" htmlFor="interviewMode">
                Interview Mode
              </label>
              <select
                id="interviewMode"
                className="form-select"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
              >
                <option value="Video Call (Google Meet)">Video Call (Google Meet)</option>
                <option value="Video Call (Zoom / Teams)">Video Call (Zoom / Teams)</option>
                <option value="In-Person (Office Campus)">In-Person (Office Campus)</option>
                <option value="Telephonic Screening">Telephonic Screening</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold small text-dark" htmlFor="meetingLink">
                Meeting Link or Campus Room Location
              </label>
              <input
                type="text"
                id="meetingLink"
                className="form-control"
                placeholder="https://meet.google.com/xyz or Bangalore HQ, Floor 4"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small text-dark" htmlFor="interviewerName">
                Interviewer(s) & Panel
              </label>
              <input
                type="text"
                id="interviewerName"
                className="form-control"
                placeholder="e.g. Suresh Kumar (TA Lead) & Principal Architect"
                value={interviewer}
                onChange={(e) => setInterviewer(e.target.value)}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold small text-dark" htmlFor="interviewNotes">
                Interview Focus & Preparation Notes
              </label>
              <textarea
                id="interviewNotes"
                rows="3"
                className="form-control"
                placeholder="Brief guidelines shared with the candidate and panel..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>
            </div>

            <div className="col-12 mt-4 pt-3 border-top d-flex justify-content-end gap-2">
              <Link to="/recruiter/applicants" className="btn btn-outline-secondary px-4">
                Cancel
              </Link>
              <button
                type="submit"
                className="btn btn-yjk-secondary px-4 fw-semibold"
                disabled={submitting}
              >
                {submitting ? 'Confirming Schedule...' : 'Confirm & Send Invitation'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export const InterviewCalendarPage = () => {
  const { user } = useAuth();
  const { jobs, applications } = useJobs();

  const recruiterId = user?.id || 'rec-1';
  const myJobs = jobs.filter(j => j.recruiterId === recruiterId || !j.recruiterId);

  const scheduled = applications.filter(a =>
    (a.recruiterId === recruiterId || myJobs.some(j => j.id === a.jobId)) &&
    a.interview
  );

  return (
    <div className="interview-calendar-page py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Interview Calendar & Loops ({scheduled.length})</h3>
          <p className="text-muted small mb-0">Upcoming candidate evaluation rounds across your active openings</p>
        </div>
        <Link to="/recruiter/schedule-interview" className="btn btn-yjk-secondary btn-sm">
          <i className="bi bi-plus-lg me-1"></i> New Interview
        </Link>
      </div>

      <div className="row g-4">
        {scheduled.length > 0 ? (
          scheduled.map((app) => (
            <div key={app.id} className="col-lg-6">
              <div className="card p-4 border rounded-3 bg-white shadow-xs h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className="badge bg-primary text-white">
                      <i className="bi bi-clock me-1"></i> {app.interview.date} at {app.interview.time}
                    </span>
                    <span className="badge bg-light text-dark border small">
                      {app.interview.mode}
                    </span>
                  </div>

                  <h5 className="fw-bold text-dark mb-1">
                    <Link to={`/recruiter/candidate/${app.candidateId}?appId=${app.id}`} className="text-dark text-decoration-none">
                      {app.candidateName}
                    </Link>
                  </h5>
                  <div className="text-secondary small fw-semibold mb-3">
                    Applying for: <span className="text-primary">{app.jobTitle}</span>
                  </div>

                  <div className="p-3 bg-light rounded-3 border mb-3 small">
                    <div className="mb-1">
                      <span className="text-muted">Interviewer Panel:</span> <strong>{app.interview.interviewer}</strong>
                    </div>
                    {app.interview.notes && (
                      <div>
                        <span className="text-muted">Focus:</span> {app.interview.notes}
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex gap-2 pt-2 border-top">
                  {app.interview.meetingLink && (
                    <a
                      href={app.interview.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-yjk-primary btn-sm flex-fill"
                    >
                      <i className="bi bi-camera-video me-1"></i> Launch Meeting
                    </a>
                  )}
                  <Link
                    to={`/recruiter/candidate/${app.candidateId}?appId=${app.id}`}
                    className="btn btn-outline-secondary btn-sm"
                  >
                    View Candidate
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="card p-5 border rounded-3 bg-white text-center">
              <i className="bi bi-calendar3 display-5 text-muted d-block mb-3"></i>
              <h5 className="fw-bold text-dark">No Interviews Scheduled</h5>
              <p className="text-muted small mx-auto mb-3" style={{ maxWidth: '400px' }}>
                You do not have any pending or upcoming interview rounds scheduled with candidates.
              </p>
              <div>
                <Link to="/recruiter/schedule-interview" className="btn btn-yjk-secondary btn-sm">
                  Schedule an Interview
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
