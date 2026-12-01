import { apiRequest } from './apiConfig';

export const authService = {
  async register(payload) {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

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