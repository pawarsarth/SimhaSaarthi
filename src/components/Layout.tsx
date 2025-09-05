import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import LiveUpdates from './LiveUpdates';

const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-orange-50">
      <Sidebar />
      <div className="flex-1 flex">
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        <LiveUpdates />
      </div>
    </div>
  );
};

export default Layout;