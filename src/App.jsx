import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { JobProvider } from './context/JobContext.jsx';
import { NotificationProvider } from './context/NotificationContext.jsx';
import { AppRoutes } from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <JobProvider>
          <NotificationProvider>
            <AppRoutes />
          </NotificationProvider>
        </JobProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
