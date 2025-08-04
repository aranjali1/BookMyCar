import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pickupLocation: '',
    pickupDate: '',
    returnDate: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.pickupLocation) {
      newErrors.pickupLocation = 'Please select a pickup location';
    }
    
    if (!formData.pickupDate) {
      newErrors.pickupDate = 'Please select a pickup date';
    }
    
    if (!formData.returnDate) {
      newErrors.returnDate = 'Please select a return date';
    }
    
    if (formData.pickupDate && formData.returnDate) {
      const pickup = new Date(formData.pickupDate);
      const returnDate = new Date(formData.returnDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (pickup < today) {
        newErrors.pickupDate = 'Pickup date cannot be in the past';
      }
      
      if (returnDate <= pickup) {
        newErrors.returnDate = 'Return date must be after pickup date';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Navigate to cars page with search parameters
    const searchParams = new URLSearchParams({
      location: formData.pickupLocation,
      pickupDate: formData.pickupDate,
      returnDate: formData.returnDate
    });
    
    navigate(`/cars?${searchParams.toString()}`);
  };

  const getMinDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const getMinReturnDate = () => {
    return formData.pickupDate || getMinDate();
  };

  return (
    <section className="bg-gray-900 text-white px-6 py-12">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center gap-10">
        
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center leading-tight">
          Luxury Cars <span className="text-indigo-500">on Rent</span>
        </h1>

        {/* Horizontal Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-4xl bg-gray-800 p-6 rounded-xl shadow-lg flex flex-wrap justify-center gap-4 md:gap-6 items-end">
          
          {/* Pickup Location */}
          <div className="flex flex-col w-full sm:w-[22%] min-w-[160px]">
            <label className="text-sm font-medium mb-1">Pickup Location</label>
            <select
              required
              value={formData.pickupLocation}
              onChange={(e) => handleInputChange('pickupLocation', e.target.value)}
              className={`p-3 rounded-md bg-gray-700 text-white outline-none border ${
                errors.pickupLocation ? 'border-red-500' : 'border-gray-600'
              }`}
            >
              <option value="">Select Location</option>
              {cityList.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            {errors.pickupLocation && (
              <span className="text-red-400 text-xs mt-1">{errors.pickupLocation}</span>
            )}
          </div>

          {/* Pickup Date */}
          <div className="flex flex-col w-full sm:w-[22%] min-w-[160px]">
            <label className="text-sm font-medium mb-1">Pickup Date</label>
            <input
              type="date"
              id="pickup-date"
              min={getMinDate()}
              required
              value={formData.pickupDate}
              onChange={(e) => handleInputChange('pickupDate', e.target.value)}
              className={`p-3 rounded-md bg-gray-700 text-white outline-none border ${
                errors.pickupDate ? 'border-red-500' : 'border-gray-600'
              }`}
            />
            {errors.pickupDate && (
              <span className="text-red-400 text-xs mt-1">{errors.pickupDate}</span>
            )}
          </div>

          {/* Return Date */}
          <div className="flex flex-col w-full sm:w-[22%] min-w-[160px]">
            <label className="text-sm font-medium mb-1">Return Date</label>
            <input
              type="date"
              id="return-date"
              min={getMinReturnDate()}
              required
              value={formData.returnDate}
              onChange={(e) => handleInputChange('returnDate', e.target.value)}
              className={`p-3 rounded-md bg-gray-700 text-white outline-none border ${
                errors.returnDate ? 'border-red-500' : 'border-gray-600'
              }`}
            />
            {errors.returnDate && (
              <span className="text-red-400 text-xs mt-1">{errors.returnDate}</span>
            )}
          </div>

          {/* Search Button - Aligned */}
          <div className="w-full sm:w-[22%] min-w-[160px]">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-md w-full transition"
            >
              <img src={assets.search_icon} alt="search" className="w-5 h-5 invert" />
              Search Cars
            </button>
          </div>
        </form>

        {/* Image */}
        <div className="w-full max-w-4xl">
          <img
            src={assets.main_car}
            alt="main car"
            className="w-full max-h-[500px] object-contain"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
