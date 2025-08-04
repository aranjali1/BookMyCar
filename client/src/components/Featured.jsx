import React from 'react'
import Title from './Title'
import { dummyCarData } from '../assets/assets'
import CarCards from './CarCards'
import { useNavigate } from 'react-router-dom'

const Featured = () => {
    const navigate=useNavigate();
  return (
    <div className="bg-gray-900 text-gray-100 py-16 px-4 sm:px-6 lg:px-8">

      {/* Section Title */}
      <div className="text-center mb-12">
        <Title
          title="Featured Vehicles"
          subtitle="Explore our selection of premium vehicles available for your next adventure."
        />
      </div>

      {/* Car Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyCarData.slice(0, 6).map((car) => (
          <div key={car._id} className="transition-transform hover:scale-105 duration-300">
            <CarCards car={car} />
          </div>
        ))}
      </div>

      {/* Explore All Button */}
      <div className="flex justify-center mt-12">
        <button 
        onClick={() =>{ navigate('/cars');
            scrollTo(0,0);
        }}
        className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold px-7 py-3 rounded-xl shadow-lg transition-all duration-300">
          Explore All Cars
        </button>
      </div>

    </div>
  )
}

export default Featured
