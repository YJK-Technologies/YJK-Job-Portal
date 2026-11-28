export const INITIAL_AUDIT_LOGS = [
  {
    id: 'log-1',
    actorName: 'Admin System',
    actorEmail: 'admin@yjkportal.com',
    action: 'JOB_APPROVED',
    entityType: 'Job Posting',
    entityId: 'job-1',
    entityName: 'Senior Full Stack React & Node Engineer',
    ipAddress: '192.168.1.42',
    timestamp: '2026-10-10T12:00:00Z',
    details: 'Job listing approved after verifying compliance with non-discriminatory guidelines.'
  },
  {
    id: 'log-2',
    actorName: 'Admin System',
    actorEmail: 'admin@yjkportal.com',
    action: 'COMPANY_VERIFIED',
    entityType: 'Company Profile',
    entityId: 'comp-1',
    entityName: 'TechNovus Solutions',
    ipAddress: '192.168.1.42',
    timestamp: '2026-10-09T14:22:00Z',
    details: 'Corporate registration documents verified with Ministry of Corporate Affairs.'
  },
  {
    id: 'log-3',
    actorName: 'Suresh Kumar',
    actorEmail: 'recruiter@yjkportal.com',
    action: 'STATUS_CHANGED',
    entityType: 'Job Application',
    entityId: 'app-1',
    entityName: 'Rahul Sharma -> TechNovus Solutions',
    ipAddress: '106.51.78.21',
    timestamp: '2026-10-13T10:30:00Z',
    details: 'Status changed from Shortlisted to Interview Scheduled.'
  },
  {
    id: 'log-4',
    actorName: 'Rahul Sharma',
    actorEmail: 'seeker@yjkportal.com',
    action: 'RESUME_UPDATED',
    entityType: 'Job Seeker Profile',
    entityId: 'user-seeker-1',
    entityName: 'Rahul Sharma',
    ipAddress: '49.207.198.11',
    timestamp: '2026-10-01T09:12:00Z',
    details: 'Uploaded updated resume Rahul_Sharma_Senior_FullStack_Resume.pdf (420 KB).'
  },
  {
    id: 'log-5',
    actorName: 'Admin System',
    actorEmail: 'admin@yjkportal.com',
    action: 'JOB_REPORT_INVESTIGATED',
    entityType: 'Job Posting',
    entityId: 'job-31',
    entityName: 'Unverified Quick-Pay Cryptocurrency Data Entry',
    ipAddress: '192.168.1.42',
    timestamp: '2026-10-12T19:00:00Z',
    details: 'Under moderation review following 4 user fraud reports.'
  }
];
