import React, { useState } from 'react';
import { assets, dummyUserData, ownerMenuLinks } from '../../assets/assets';
import { NavLink, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const user = dummyUserData;
  const location = useLocation();
  const [image, setImage] = useState('');

  const updateImage = async () => {
    user.image = URL.createObjectURL(image);
    setImage('');
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white w-full max-w-[280px] px-4 py-6 flex flex-col gap-6 shadow-lg rounded-r-2xl">
      {/* Profile */}
      <div className="flex flex-col items-center gap-3">
        <label htmlFor="image" className="relative group cursor-pointer">
          <img
            src={image ? URL.createObjectURL(image) : user?.image}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-4 border-white"
          />
          <input
            type="file"
            id="image"
            hidden
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <div className="absolute bottom-2 right-2 bg-white p-1 rounded-full shadow group-hover:scale-105 transition-transform">
            <img src={assets.edit_icon} alt="Edit" className="w-4 h-4" />
          </div>
        </label>
        {image && (
          <button
            onClick={updateImage}
            className="text-sm px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded-full transition"
          >
            Save
          </button>
        )}
        <p className="text-lg font-semibold">{user?.name}</p>
      </div>

      {/* Sidebar Links */}
      <div className="flex flex-col gap-3">
        {ownerMenuLinks.map((link, index) => {
          const isActive = link.path === location.pathname;
          return (
            <NavLink
              key={index}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${
                isActive
                  ? 'bg-blue-500 text-white font-semibold'
                  : 'hover:bg-gray-800'
              }`}
            >
              <img
                src={isActive ? link.coloredIcon : link.icon}
                alt=""
                className="w-5 h-5"
              />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
