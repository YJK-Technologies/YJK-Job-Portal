import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_CANDIDATES } from '../data/candidatesData.js';
import { INITIAL_RECRUITERS } from '../data/recruitersData.js';
import authService from '../services/authService.js';

const AuthContext = createContext(null);

const DEMO_ACCOUNTS = {
  seeker: {
    id: 'user-seeker-1',
    fullName: 'Rahul Sharma',
    email: 'seeker@yjkportal.com',
    role: 'seeker',
    avatar: 'RS',
    avatarBg: 'var(--yjk-primary)',
    headline: 'Senior Full Stack Developer | React & Node.js',
    location: 'Bangalore, India'
  },
  recruiter: {
    id: 'rec-1',
    fullName: 'Suresh Kumar',
    email: 'recruiter@yjkportal.com',
    role: 'recruiter',
    avatar: 'SK',
    avatarBg: 'var(--yjk-primary)',
    companyId: 'comp-1',
    companyName: 'TechNovus Solutions',
    designation: 'Head of Global Talent Acquisition',
    location: 'Bangalore, India'
  },
  admin: {
    id: 'admin-1',
    fullName: 'Pooja Narang',
    email: 'admin@yjkportal.com',
    role: 'admin',
    avatar: 'PN',
    avatarBg: 'var(--yjk-secondary)',
    designation: 'Portal Super Administrator',
    location: 'Mumbai, India'
  }
};

const AUTH_STORAGE_KEY = 'yjk_auth_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch (err) {
      console.error('Failed to sync auth with localStorage', err);
    }
  }, [user]);

  const loginAsDemo = (role) => {
    const demoUser = DEMO_ACCOUNTS[role] || DEMO_ACCOUNTS.seeker;
    setUser(demoUser);
    return demoUser;
  };

  const register = async (userData, role = 'seeker') => {
    const data = await authService.register({ ...userData, role });
    return { success: true, user: data.user };
  };

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    setUser(data.user);
    if (data.token) localStorage.setItem('yjk_token', data.token);
    return data.user;
  };

  const logout = async () => {
    try {
      if (user?.user_code) {
        await authService.logout(user.user_code);
      }
    } catch (err) {
      console.error('Logout API error:', err);
    } finally {
      setUser(null);
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem('yjk_token');
    }
  };

  const updateProfile = (updatedFields) => {
    setUser((prev) => {
      const updated = { ...prev, ...updatedFields };
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        loginAsDemo,
        login,
        register,
        logout,
        updateProfile,
        DEMO_ACCOUNTS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
