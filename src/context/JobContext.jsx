import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_JOBS } from '../data/jobsData.js';
import { INITIAL_COMPANIES } from '../data/companiesData.js';
import { INITIAL_APPLICATIONS } from '../data/applicationsData.js';
import { INITIAL_CANDIDATES } from '../data/candidatesData.js';
import { INITIAL_AUDIT_LOGS } from '../data/auditLogsData.js';
import { useAuth } from './AuthContext.jsx';

const JobContext = createContext(null);

const STORAGE_KEYS = {
  JOBS: 'yjk_jobs_store',
  COMPANIES: 'yjk_companies_store',
  APPLICATIONS: 'yjk_applications_store',
  CANDIDATES: 'yjk_candidates_store',
  SAVED_JOBS: 'yjk_saved_jobs_store',
  ALERTS: 'yjk_job_alerts_store',
  AUDIT_LOGS: 'yjk_audit_logs_store'
};

export const JobProvider = ({ children }) => {
  const { user } = useAuth();

  // Load state from localStorage or initial datasets
  const [jobs, setJobs] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.JOBS);
      return data ? JSON.parse(data) : INITIAL_JOBS;
    } catch {
      return INITIAL_JOBS;
    }
  });

  const [companies, setCompanies] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.COMPANIES);
      return data ? JSON.parse(data) : INITIAL_COMPANIES;
    } catch {
      return INITIAL_COMPANIES;
    }
  });

  const [applications, setApplications] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
      return data ? JSON.parse(data) : INITIAL_APPLICATIONS;
    } catch {
      return INITIAL_APPLICATIONS;
    }
  });

  const [candidates, setCandidates] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CANDIDATES);
      return data ? JSON.parse(data) : INITIAL_CANDIDATES;
    } catch {
      return INITIAL_CANDIDATES;
    }
  });

  const [savedJobIds, setSavedJobIds] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SAVED_JOBS);
      return data ? JSON.parse(data) : ['job-1', 'job-5', 'job-11'];
    } catch {
      return ['job-1', 'job-5', 'job-11'];
    }
  });

  const [alerts, setAlerts] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ALERTS);
      return data ? JSON.parse(data) : [
        { id: 'al-1', title: 'React Full Stack in Bangalore', keyword: 'React', location: 'Bangalore, India', frequency: 'Daily', active: true },
        { id: 'al-2', title: 'Lead DevOps Remote', keyword: 'DevOps', location: 'Remote (Worldwide)', frequency: 'Weekly', active: true }
      ];
    } catch {
      return [];
    }
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
      return data ? JSON.parse(data) : INITIAL_AUDIT_LOGS;
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CANDIDATES, JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Actions
  const toggleSaveJob = (jobId) => {
    setSavedJobIds((prev) => {
      if (prev.includes(jobId)) {
        return prev.filter(id => id !== jobId);
      } else {
        return [...prev, jobId];
      }
    });
  };

  const isJobSaved = (jobId) => savedJobIds.includes(jobId);

  const hasApplied = (jobId, candidateId) => {
    const candidateIdentifier = candidateId || (user ? user.id : 'user-seeker-1');
    return applications.some(app => app.jobId === jobId && (app.candidateId === candidateIdentifier || (user && app.candidateEmail === user.email)));
  };

  const applyToJob = (jobId, coverNote = '') => {
    const targetJob = jobs.find(j => j.id === jobId);
    if (!targetJob) return { success: false, message: 'Job not found' };

    const candidateId = user ? user.id : 'user-seeker-1';
    const currentCandidate = candidates.find(c => c.id === candidateId) || candidates[0];

    const newApp = {
      id: `app-${Date.now()}`,
      jobId: targetJob.id,
      jobTitle: targetJob.title,
      companyId: targetJob.companyId,
      companyName: targetJob.companyName,
      companyLogo: targetJob.companyLogo,
      companyLogoBg: targetJob.companyLogoBg,
      candidateId: currentCandidate.id,
      candidateName: user?.fullName || currentCandidate.fullName,
      candidateEmail: user?.email || currentCandidate.email,
      candidatePhone: currentCandidate.phone,
      candidateLocation: currentCandidate.currentLocation,
      candidateExperience: currentCandidate.totalExperience,
      recruiterId: targetJob.recruiterId || 'rec-1',
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      resumeName: currentCandidate.resumeName,
      coverNote: coverNote || 'Applied through YJK Job Portal',
      internalNotes: '',
      interview: null,
      timeline: [
        {
          status: 'Applied',
          date: new Date().toISOString().split('T')[0],
          note: 'Application submitted successfully via YJK Portal'
        }
      ]
    };

    setApplications(prev => [newApp, ...prev]);

    // Add audit log
    const logItem = {
      id: `log-${Date.now()}`,
      actorName: user?.fullName || 'Job Seeker',
      actorEmail: user?.email || 'seeker@yjkportal.com',
      action: 'JOB_APPLIED',
      entityType: 'Job Application',
      entityId: newApp.id,
      entityName: `${targetJob.title} at ${targetJob.companyName}`,
      ipAddress: '127.0.0.1',
      timestamp: new Date().toISOString(),
      details: `Application submitted with cover note: "${coverNote.substring(0, 40)}..."`
    };
    setAuditLogs(prev => [logItem, ...prev]);

    return { success: true, application: newApp };
  };

  const createJob = (jobData) => {
    const newJob = {
      id: `job-${Date.now()}`,
      status: 'Active', // Active by default for recruiters in demo
      postedDate: new Date().toISOString().split('T')[0],
      isFeatured: false,
      isFresher: jobData.minExperience === 0,
      isReported: false,
      companyLogo: (jobData.companyName || 'CO').substring(0, 2).toUpperCase(),
      companyLogoBg: 'var(--yjk-primary)',
      ...jobData
    };

    setJobs(prev => [newJob, ...prev]);

    // Update company count
    if (jobData.companyId) {
      setCompanies(prev => prev.map(c => c.id === jobData.companyId ? { ...c, openPositionsCount: (c.openPositionsCount || 0) + 1 } : c));
    }

    // Add audit log
    const logItem = {
      id: `log-${Date.now()}`,
      actorName: user?.fullName || 'Recruiter',
      actorEmail: user?.email || 'recruiter@yjkportal.com',
      action: 'JOB_CREATED',
      entityType: 'Job Posting',
      entityId: newJob.id,
      entityName: newJob.title,
      ipAddress: '127.0.0.1',
      timestamp: new Date().toISOString(),
      details: `New job created in ${newJob.department || 'General'} department.`
    };
    setAuditLogs(prev => [logItem, ...prev]);

    return newJob;
  };

  const updateJob = (jobId, updatedData) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, ...updatedData } : j));
  };

  const deleteJob = (jobId) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
  };

  const changeJobStatus = (jobId, newStatus) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: newStatus } : j));
  };

  const approveJob = (jobId) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'Active' } : j));
    const targetJob = jobs.find(j => j.id === jobId);
    const logItem = {
      id: `log-${Date.now()}`,
      actorName: user?.fullName || 'Admin',
      actorEmail: user?.email || 'admin@yjkportal.com',
      action: 'JOB_APPROVED',
      entityType: 'Job Posting',
      entityId: jobId,
      entityName: targetJob?.title || 'Job Listing',
      ipAddress: '127.0.0.1',
      timestamp: new Date().toISOString(),
      details: 'Job listing approved in Admin Queue and set to Active.'
    };
    setAuditLogs(prev => [logItem, ...prev]);
  };

  const rejectJob = (jobId, reason = 'Did not meet compliance criteria') => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'Rejected', rejectionReason: reason } : j));
    const targetJob = jobs.find(j => j.id === jobId);
    const logItem = {
      id: `log-${Date.now()}`,
      actorName: user?.fullName || 'Admin',
      actorEmail: user?.email || 'admin@yjkportal.com',
      action: 'JOB_REJECTED',
      entityType: 'Job Posting',
      entityId: jobId,
      entityName: targetJob?.title || 'Job Listing',
      ipAddress: '127.0.0.1',
      timestamp: new Date().toISOString(),
      details: `Job rejected with reason: ${reason}`
    };
    setAuditLogs(prev => [logItem, ...prev]);
  };

  const reportJob = (jobId, reason) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, isReported: true, reportReason: reason } : j));
  };

  const dismissReport = (jobId) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, isReported: false, reportReason: '' } : j));
  };

  const verifyCompany = (companyId, isApproved) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        return {
          ...c,
          verified: isApproved,
          verificationStatus: isApproved ? 'Approved' : 'Rejected'
        };
      }
      return c;
    }));
  };

  const updateApplicationStatus = (appId, newStatus, internalNotes = '') => {
    const today = new Date().toISOString().split('T')[0];
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        const updatedTimeline = [
          ...(app.timeline || []),
          {
            status: newStatus,
            date: today,
            note: internalNotes ? `Status updated: ${internalNotes}` : `Status transitioned to ${newStatus}`
          }
        ];
        return {
          ...app,
          status: newStatus,
          internalNotes: internalNotes || app.internalNotes,
          timeline: updatedTimeline
        };
      }
      return app;
    }));
  };

  const scheduleInterview = (appId, interviewData) => {
    const today = new Date().toISOString().split('T')[0];
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        const updatedTimeline = [
          ...(app.timeline || []),
          {
            status: 'Interview Scheduled',
            date: today,
            note: `Interview scheduled on ${interviewData.date} at ${interviewData.time} via ${interviewData.mode}`
          }
        ];
        return {
          ...app,
          status: 'Interview Scheduled',
          interview: interviewData,
          timeline: updatedTimeline
        };
      }
      return app;
    }));
  };

  const updateCandidateProfile = (candidateId, updatedProfile) => {
    setCandidates(prev => prev.map(c => c.id === candidateId ? { ...c, ...updatedProfile } : c));
  };

  const addAlert = (alertData) => {
    const newAlert = {
      id: `al-${Date.now()}`,
      active: true,
      ...alertData
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const deleteAlert = (id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.JOBS);
    localStorage.removeItem(STORAGE_KEYS.COMPANIES);
    localStorage.removeItem(STORAGE_KEYS.APPLICATIONS);
    localStorage.removeItem(STORAGE_KEYS.CANDIDATES);
    localStorage.removeItem(STORAGE_KEYS.SAVED_JOBS);
    localStorage.removeItem(STORAGE_KEYS.ALERTS);
    localStorage.removeItem(STORAGE_KEYS.AUDIT_LOGS);

    setJobs(INITIAL_JOBS);
    setCompanies(INITIAL_COMPANIES);
    setApplications(INITIAL_APPLICATIONS);
    setCandidates(INITIAL_CANDIDATES);
    setSavedJobIds(['job-1', 'job-5', 'job-11']);
    setAlerts([]);
    setAuditLogs(INITIAL_AUDIT_LOGS);
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        companies,
        applications,
        candidates,
        savedJobIds,
        alerts,
        auditLogs,
        toggleSaveJob,
        isJobSaved,
        hasApplied,
        applyToJob,
        createJob,
        updateJob,
        deleteJob,
        changeJobStatus,
        approveJob,
        rejectJob,
        reportJob,
        dismissReport,
        verifyCompany,
        updateApplicationStatus,
        scheduleInterview,
        updateCandidateProfile,
        addAlert,
        deleteAlert,
        resetDemoData
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};
