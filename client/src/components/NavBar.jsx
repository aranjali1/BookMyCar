import React from 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx';

const NavBar = ({setShowLogin}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gray-900 shadow-md">
      <div className="max-w-screen-xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        
        {/* Logo + Name */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link to="/" className="flex items-center gap-3">
            <img src={assets.logo} alt="logo" className="w-16 h-16 object-contain" />
            <p className="text-2xl font-bold text-white">BookMyCar</p>
          </Link>
        </div>

        {/* Menu Links - Centered */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 w-full md:w-auto">
          {menuLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className={`text-gray-300 text-lg hover:text-white transition font-medium ${
                location.pathname === link.path ? 'text-white font-semibold' : ''
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Search + Buttons Container */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full md:w-auto">
          
          {/* Search Bar */}
          <div className="flex items-center gap-3 bg-gray-800 px-4 py-2 rounded-full w-full md:w-auto">
            <input
              type="text"
              placeholder="Search Cars"
              className="bg-transparent outline-none text-base w-full md:w-52 text-white placeholder-gray-400"
            />
            <img src={assets.search_icon} alt="search" className="w-5 h-5 invert" />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-center w-full md:w-auto">
            {isAuthenticated ? (
              <>
                <button 
                  className="bg-indigo-600 text-white px-5 py-2 rounded-full text-base hover:bg-indigo-700 transition w-full md:w-auto"
                  onClick={() => navigate('/owner')}
                >
                  Dashboard
                </button>
                <button 
                  className="border border-green-400 text-green-400 px-5 py-2 rounded-full text-base hover:bg-green-500 hover:text-white transition w-full md:w-auto"
                  onClick={() => navigate('/my-bookings')}
                >
                  My Bookings
                </button>
                <button 
                  className="border border-red-400 text-red-400 px-5 py-2 rounded-full text-base hover:bg-red-500 hover:text-white transition w-full md:w-auto"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="border border-blue-400 text-blue-400 px-5 py-2 rounded-full text-base hover:bg-blue-500 hover:text-white transition w-full md:w-auto"
              >
                Login
              </button>
            )}
          </div>
        </div>

      </div>
    </nav>
  )
}

export default NavBar
