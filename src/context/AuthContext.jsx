import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_CANDIDATES } from '../data/candidatesData.js';
import { INITIAL_RECRUITERS } from '../data/recruitersData.js';
import authService from '../services/authService';

const AuthContext = createContext(null);

const DEMO_ACCOUNTS = {
  seeker: {
    id: 'user-seeker-1',
    fullName: 'Rahul Sharma',
    email: 'seeker@yjkportal.com',
    role: 'seeker',
    avatar: 'RS',
    avatarBg: '#0f2e59',
    headline: 'Senior Full Stack Developer | React & Node.js',
    location: 'Bangalore, India'
  },
  recruiter: {
    id: 'rec-1',
    fullName: 'Suresh Kumar',
    email: 'recruiter@yjkportal.com',
    role: 'recruiter',
    avatar: 'SK',
    avatarBg: '#0f2e59',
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
    avatarBg: '#0d9488',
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

  // const login = async (email, password, role) => {
  //   setLoading(true);
  //   // Simulate network latency
  //   await new Promise((r) => setTimeout(r, 400));
  //   setLoading(false);

  //   // In demo mode, if matching standard demo credentials or any valid entry
  //   if (role === 'admin' || email.includes('admin')) {
  //     const adminUser = { ...DEMO_ACCOUNTS.admin, email: email || DEMO_ACCOUNTS.admin.email };
  //     setUser(adminUser);
  //     return { success: true, user: adminUser };
  //   } else if (role === 'recruiter' || email.includes('recruiter')) {
  //     const recUser = { ...DEMO_ACCOUNTS.recruiter, email: email || DEMO_ACCOUNTS.recruiter.email };
  //     setUser(recUser);
  //     return { success: true, user: recUser };
  //   } else {
  //     const seekerUser = { ...DEMO_ACCOUNTS.seeker, email: email || DEMO_ACCOUNTS.seeker.email };
  //     setUser(seekerUser);
  //     return { success: true, user: seekerUser };
  //   }
  // };

  const login = async (email, password) => {
  const data = await authService.login(email, password);
  setUser(data.user);
  localStorage.setItem('yjk_user', JSON.stringify(data.user));
  return data.user;
};

  const register = async (userData, role = 'seeker') => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 450));
    setLoading(false);

    const newUser = {
      id: `user-${Date.now()}`,
      fullName: userData.fullName || 'Demo User',
      email: userData.email,
      role: role,
      avatar: (userData.fullName || 'DU').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      avatarBg: role === 'recruiter' ? '#0d9488' : '#0f2e59',
      companyName: userData.companyName || '',
      companyId: userData.companyId || (role === 'recruiter' ? 'comp-custom' : ''),
      headline: userData.headline || 'Professional Profile',
      location: userData.location || 'Bangalore, India'
    };

    setUser(newUser);
    return { success: true, user: newUser };
  };

  // const logout = () => {
  //   setUser(null);
  // };

  const logout = async () => {
  try {
    if (user?.user_code) {
      await authService.logout(user.user_code);
    }
  } catch (err) {
    console.error('Logout API error:', err);
  } finally {
    setUser(null);
    localStorage.removeItem('yjk_user');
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