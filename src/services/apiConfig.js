/**
 * Centralized API Configuration Placeholder
 * Designed for future integration with Node.js, Express.js & MS SQL Server backend REST APIs.
 * Currently running in mock mode with localStorage persistence.
 */
 
// export const API_CONFIG = {
//   BASE_URL: process.env.VITE_API_BASE_URL || '/api/v1',
//   TIMEOUT_MS: 8000,
//   USE_MOCK: true,
//   ENDPOINTS: {
//     AUTH: {
//       LOGIN: '/auth/login',
//       REGISTER: '/auth/register',
//       LOGOUT: '/auth/logout',
//       ME: '/auth/me',
//       REFRESH: '/auth/refresh'
//     },
//     JOBS: {
//       LIST: '/jobs',
//       DETAILS: (id) => `/jobs/${id}`,
//       CREATE: '/jobs',
//       UPDATE: (id) => `/jobs/${id}`,
//       DELETE: (id) => `/jobs/${id}`,
//       SAVED: '/jobs/saved',
//       APPLY: (id) => `/jobs/${id}/apply`
//     },
//     COMPANIES: {
//       LIST: '/companies',
//       DETAILS: (id) => `/companies/${id}`,
//       VERIFY: (id) => `/companies/${id}/verify`
//     },
//     APPLICATIONS: {
//       LIST: '/applications',
//       DETAILS: (id) => `/applications/${id}`,
//       UPDATE_STATUS: (id) => `/applications/${id}/status`,
//       INTERVIEW: (id) => `/applications/${id}/interview`
//     },
//     ADMIN: {
//       METRICS: '/admin/metrics',
//       USERS: '/admin/users',
//       APPROVE_JOB: (id) => `/admin/jobs/${id}/approve`,
//       REJECT_JOB: (id) => `/admin/jobs/${id}/reject`,
//       AUDIT_LOGS: '/admin/audit-logs'
//     }
//   }
// };


export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
 
export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
 
  const data = await response.json().catch(() => ({}));
 
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
 
  return data;
}