import React from 'react';
import { assets, dummyUserData } from '../../assets/assets';
import { Link } from 'react-router-dom';

const NavOwn = () => {
  const user = dummyUserData;

  return (
    <nav className="bg-gray-900 shadow-md">
      <div className="max-w-screen-xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Logo + Name */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={assets.logo} alt="logo" className="w-16 h-16 object-contain" />
            <p className="text-2xl font-bold text-white">BookMyCar</p>
          </Link>
        </div>

        {/* Owner Greeting */}
        <div className="text-white text-lg md:text-xl font-medium">
          Welcome, <span className="font-semibold">{user.name || 'Owner'}</span>
        </div>
      </div>
    </nav>
  );
};

export default NavOwn;
