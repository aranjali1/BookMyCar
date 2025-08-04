import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { assets, dummyCarData } from '../assets/assets';
import Loading from '../components/Loading';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [car, setCar] = useState(null);

  useEffect(() => {
    setCar(dummyCarData.find((car) => car._id === id));
  }, [id]);

  const handleSSubmit = async(e) => {
    e.preventDefault();
  }

  return car ? (
    <div className="min-h-screen bg-[#f1f5f9] dark:bg-[#0f172a] px-4 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-sm mb-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          ← Back to all cars
        </button>

        {/* Main Card */}
        <div className="bg-white dark:bg-[#1e293b] text-gray-800 dark:text-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          
          {/* Image */}
          <div className="w-full h-64 lg:h-full">
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-full object-cover object-center rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl"
            />
          </div>

          {/* Details Section */}
          <div className="p-6 flex flex-col gap-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                {car.brand} {car.model}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {car.category} • {car.year}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
                { icon: assets.fuel_icon, text: car.fuel_type },
                { icon: assets.car_icon, text: car.transmission },
                { icon: assets.location_icon, text: car.location },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <img src={icon} alt="" className="w-5 h-5" />
                  {text}
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-1">Description</h2>
              <p className="text-sm">{car.description}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-1">Features</h2>
              <ul className="flex flex-wrap gap-2 text-sm">
                {["360 Camera", "Bluetooth", "GPS", "Heated Seats", "Rear View Mirror"].map((item) => (
                  <li key={item} className="flex items-center gap-2 px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <img src={assets.check_icon} alt="✔" className="w-4 h-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSSubmit}
            className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl shadow-inner mt-2 flex flex-col gap-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                ₹{car.pricePerDay}
                <span className="text-sm text-gray-500">/ day</span>
              </div>

              <div>
                <label htmlFor="pickup-date" className="block text-sm mb-1">Pickup Date</label>
                <input
                  type="date"
                  id="pickup-date"
                  name="pickup-date"
                  className="w-full px-3 py-2 border rounded-md"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div>
                <label htmlFor="return-date" className="block text-sm mb-1">Return Date</label>
                <input
                  type="date"
                  id="return-date"
                  name="return-date"
                  className="w-full px-3 py-2 border rounded-md"
                  required
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md"
              >
                Book Now
              </button>
              <p className="text-xs text-center text-gray-500">
                No credit card required to reserve
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default CarDetails;
