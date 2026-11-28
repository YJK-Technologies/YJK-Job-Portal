import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../common/Navbar.jsx';
import { Footer } from '../common/Footer.jsx';
import { DemoRoleSwitcher } from '../common/DemoRoleSwitcher.jsx';

export const PublicLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <DemoRoleSwitcher />
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
