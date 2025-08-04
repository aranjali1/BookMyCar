import React from 'react';
import NavOwn from '../../components/owner/NavOwn';
import Sidebar from '../../components/owner/Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">
      {/* Sticky Navbar */}
      <div className="sticky top-0 z-50 bg-[#0f172a]">
        <NavOwn />
      </div>

      {/* Sidebar + Main Content */}
      <div className="flex flex-1">
        {/* Sticky Sidebar */}
        <div className="w-64 hidden md:block bg-[#1e293b] h-[calc(100vh-64px)] sticky top-[64px]">
          {/* 👆 Adjust top offset to match navbar height */}
          <Sidebar />
        </div>

        {/* Scrollable Main Content */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto max-h-[calc(100vh-64px)]">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
