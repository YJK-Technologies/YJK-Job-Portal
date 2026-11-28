// import { API_CONFIG } from './apiConfig.js';
 
// export const authService = {
//   async login(email, password, role) {
//     // In future: return fetch(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.AUTH.LOGIN, { ... })
//     return { success: true, email, role };
//   },
 
//   async register(userData, role) {
//     return { success: true, user: userData, role };
//   },
 
//   async getCurrentUser() {
//     const raw = localStorage.getItem('yjk_auth_user');
//     return raw ? JSON.parse(raw) : null;
//   },
 
//   async logout() {
//     localStorage.removeItem('yjk_auth_user');
//     return { success: true };
//   }
// };


import { apiRequest } from './apiConfig';
 
export const authService = {
  async login(email, password) {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
 
  async logout(user_code) {
    return apiRequest('/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ user_code }),
    });
  },
};
 
export default authService;