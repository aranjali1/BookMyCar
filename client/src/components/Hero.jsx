import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'

const Hero = () => {
  const [pickLocation, setPickLocation] = useState('')

  return (
    <section className="bg-gray-900 text-white px-6 py-12">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center gap-10">
        
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center leading-tight">
          Luxury Cars <span className="text-indigo-500">on Rent</span>
        </h1>

        {/* Horizontal Form */}
        <form className="w-full max-w-4xl bg-gray-800 p-6 rounded-xl shadow-lg flex flex-wrap justify-center gap-4 md:gap-6 items-end">
          
          {/* Pickup Location */}
          <div className="flex flex-col w-full sm:w-[22%] min-w-[160px]">
            <select
              required
              value={pickLocation}
              onChange={(e) => setPickLocation(e.target.value)}
              className="p-3 rounded-md bg-gray-700 text-white outline-none"
            >
              <option value="">Pickup Location</option>
              {cityList.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Pickup Date */}
          <div className="flex flex-col w-full sm:w-[22%] min-w-[160px]">
            <input
              type="date"
              id="pickup-date"
              min={new Date().toISOString().split('T')[0]}
              required
              className="p-3 rounded-md bg-gray-700 text-white outline-none"
            />
          </div>

          {/* Return Date */}
          <div className="flex flex-col w-full sm:w-[22%] min-w-[160px]">
            <input
              type="date"
              id="return-date"
              min={new Date().toISOString().split('T')[0]}
              required
              className="p-3 rounded-md bg-gray-700 text-white outline-none"
            />
          </div>

          {/* Search Button - Aligned */}
          <div className="w-full sm:w-[22%] min-w-[160px]">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-md w-full transition"
            >
              <img src={assets.search_icon} alt="search" className="w-5 h-5 invert" />
              Search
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
