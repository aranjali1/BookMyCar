import React, { useState } from 'react';
import Title from '../components/Title';
import { assets, dummyCarData } from '../assets/assets';
import CarCards from '../components/CarCards';

const Cars = () => {
  const [input, setInput] = useState('');

  return (
    <div className="min-h-screen bg-[#f1f5f9] dark:bg-[#0f172a] px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Title */}
        <div>
          <Title
            title="Available Cars"
            subtitle="Browse our selection of premium vehicles available for your next adventure."
          />

          {/* Search Bar (Centered & Aligned) */}
          <div className="mt-6 flex justify-center">
            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-3 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 w-full max-w-2xl">
              <img
                src={assets.search_icon}
                alt="Search"
                className="w-5 h-5 opacity-70"
              />
              <input
                onChange={(e) => setInput(e.target.value)}
                value={input}
                type="text"
                placeholder="Search by make, model, or features"
                className="flex-1 bg-transparent outline-none px-2 text-sm placeholder-gray-400 dark:text-white"
              />
              <img
                src={assets.filter_icon}
                alt="Filter"
                className="w-5 h-5 cursor-pointer opacity-70"
              />
            </div>
          </div>
        </div>

        {/* Car Count */}
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Showing {dummyCarData.length} Cars
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dummyCarData.map((car, index) => (
            <div key={index}>
              <CarCards car={car} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cars;
