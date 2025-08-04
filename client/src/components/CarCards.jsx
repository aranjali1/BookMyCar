import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../services/api.js';

const CarCards = ({ car }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-700"
    onClick={()=>{navigate(`/car-details/${car._id}`); scrollTo(0,0);}}>
      
      {/* Image + Availability + Price */}
      <div className="relative">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-48 object-cover"
        />
        {car.isAvailable && (
          <span className="absolute top-2 left-2 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
            Available Now
          </span>
        )}
        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-3 py-1 rounded text-sm backdrop-blur-sm">
          {formatPrice(car.pricePerDay)}
          <span className="text-xs text-gray-300"> / day</span>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 flex flex-col justify-between h-full">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-white">
            {car.brand} {car.model}
          </h3>
          <p className="text-sm text-gray-400">
            {car.category} &middot; {car.year}
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-3 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <img src={assets.users_icon} alt="" className="w-5 h-5 invert" />
            <span>{car.seating_capacity} Seats</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={assets.fuel_icon} alt="" className="w-5 h-5 invert" />
            <span>{car.fuel_type}</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={assets.car_icon} alt="" className="w-5 h-5 invert" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={assets.location_icon} alt="" className="w-5 h-5 invert" />
            <span>{car.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCards;
