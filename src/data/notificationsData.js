export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    recipientRole: 'seeker',
    userId: 'user-seeker-1',
    title: 'Interview Scheduled',
    message: 'TechNovus Solutions scheduled your System Architecture interview for Oct 18, 2026 at 14:30 IST.',
    type: 'interview',
    link: '/seeker/interviews',
    read: false,
    timestamp: '2026-10-13T10:30:00Z'
  },
  {
    id: 'notif-2',
    recipientRole: 'seeker',
    userId: 'user-seeker-1',
    title: 'Application Shortlisted',
    message: 'Congratulations! Your application for Senior Frontend Developer at FinVantage Global has been shortlisted.',
    type: 'success',
    link: '/seeker/applied-jobs',
    read: false,
    timestamp: '2026-10-12T15:20:00Z'
  },
  {
    id: 'notif-3',
    recipientRole: 'seeker',
    userId: 'user-seeker-1',
    title: 'New Recommended Job',
    message: 'A new role matching your profile was posted: Senior Full Stack React & Node Engineer at QuantumScale Labs.',
    type: 'job',
    link: '/jobs/job-3',
    read: true,
    timestamp: '2026-10-11T09:15:00Z'
  },
  {
    id: 'notif-4',
    recipientRole: 'recruiter',
    userId: 'rec-1',
    title: 'New Applicant Received',
    message: 'Naveen Kumar submitted an application for "Junior React & JavaScript Frontend Developer".',
    type: 'candidate',
    link: '/recruiter/applicants',
    read: false,
    timestamp: '2026-10-13T16:45:00Z'
  },
  {
    id: 'notif-5',
    recipientRole: 'recruiter',
    userId: 'rec-1',
    title: 'Interview Confirmed',
    message: 'Rahul Sharma confirmed attendance for the System Architecture round on Oct 18.',
    type: 'interview',
    link: '/recruiter/interviews',
    read: false,
    timestamp: '2026-10-13T11:00:00Z'
  },
  {
    id: 'notif-6',
    recipientRole: 'recruiter',
    userId: 'rec-1',
    title: 'Job Posting Approved',
    message: 'Your job posting "Senior Full Stack React & Node Engineer" was approved by the administrator and is now live.',
    type: 'success',
    link: '/recruiter/manage-jobs',
    read: true,
    timestamp: '2026-10-10T12:00:00Z'
  },
  {
    id: 'notif-7',
    recipientRole: 'admin',
    userId: 'admin-1',
    title: 'New Job Awaiting Approval',
    message: 'InnoByte Technologies posted "Staff Microservices Architect (Java & Kafka)" which requires approval.',
    type: 'approval',
    link: '/admin/job-approvals',
    read: false,
    timestamp: '2026-10-13T14:10:00Z'
  },
  {
    id: 'notif-8',
    recipientRole: 'admin',
    userId: 'admin-1',
    title: 'Reported Job Alert',
    message: 'A job posting "Unverified Quick-Pay Cryptocurrency Data Entry" received 4 fraud reports.',
    type: 'alert',
    link: '/admin/reported-jobs',
    read: false,
    timestamp: '2026-10-12T18:00:00Z'
  },
  {
    id: 'notif-9',
    recipientRole: 'admin',
    userId: 'admin-1',
    title: 'Company Verification Request',
    message: 'MarketMatrix Insights submitted enterprise business documents for verification.',
    type: 'company',
    link: '/admin/company-verification',
    read: true,
    timestamp: '2026-10-11T13:40:00Z'
  }
];
