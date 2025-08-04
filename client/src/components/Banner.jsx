import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { authAPI } from '../services/api.js'

const Banner = ({ setShowLogin }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const handleListCar = async () => {
    if (!isAuthenticated) {
      // Show login modal
      setShowLogin(true);
      return;
    }

    // Check if user is already an owner
    if (user && user.role === 'owner') {
      // Navigate to add car page
      navigate('/owner/add-car');
    } else {
      // Try to change user role to owner
      try {
        const response = await authAPI.changeToOwner();
        if (response.success) {
          // Refresh the page to update user role
          window.location.reload();
        } else {
          alert('Failed to become an owner. Please try again.');
        }
      } catch (error) {
        console.error('Error changing to owner:', error);
        alert('Failed to become an owner. Please try again.');
      }
    }
  };

  const getButtonText = () => {
    if (!isAuthenticated) {
      return 'Login to List Your Car';
    }
    if (user && user.role === 'owner') {
      return 'List Your Car';
    }
    return 'Become an Owner & List Your Car';
  };

  return (
    <div className="bg-gray-900 text-white py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Box Container */}
        <div className="bg-gray-800 rounded-2xl shadow-xl p-10 lg:p-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">

          {/* Left: Text */}
          <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
            <h3 className="text-3xl sm:text-4xl font-bold">Do you Own a Luxury Car?</h3>
            <p className="text-gray-400">
              Monetize your vehicle effortlessly by listing it on <span className="text-indigo-400 font-medium">BookMyCar</span>.
            </p>
            <p className="text-gray-400">
              We take care of insurance, driver verification, and secure payments — so you can earn passive income, stress-free.
            </p>
            <button 
              onClick={handleListCar}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition duration-300"
            >
              {getButtonText()}
            </button>
          </div>

          {/* Right: Image */}
          <div className="lg:w-1/2 flex justify-center">
            <img
              src={assets.banner_car_image}
              alt="Luxury Car Banner"
              className="w-full max-w-md rounded-xl shadow-md"
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Banner
