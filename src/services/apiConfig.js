export const config = {
  // Production / Deployment URL (uncomment when deploying)
  apiBaseUrl: "https://erpdev.yjktechnologies.com:5509",

  // Local Development URL (comment out when deploying)
  // apiBaseUrl: "http://localhost:5509/api",
};

export const API_BASE_URL = config.apiBaseUrl;

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('yjk_token');
  const response = await fetch(`${config.apiBaseUrl}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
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

// export const API_BASE_URL =
//   process.env.REACT_APP_API_BASE_URL || 'http://localhost:5509/api';

// export async function apiRequest(endpoint, options = {}) {
//   const token = localStorage.getItem('yjk_token');
//   const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//     headers: {
//       'Content-Type': 'application/json',
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...(options.headers || {}),
//     },
//     ...options,
//   });

//   const data = await response.json().catch(() => ({}));

//   if (!response.ok) {
//     throw new Error(data.message || 'Request failed');
//   }

//   return data;
// }


