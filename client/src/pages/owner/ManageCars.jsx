import React, { useEffect, useState } from 'react';
import { assets, dummyCarData } from '../../assets/assets';
import Title from '../../components/Title';

const ManageCars = () => {
  const [cars, setCars] = useState([]);

  const fetchCars = async () => {
    // Fix the spelling issue: isAvaliable ➜ isAvailable
    const fixedCars = dummyCarData.map((car) => ({
      ...car,
      isAvailable: car.isAvaliable ?? car.isAvailable, // fallback if needed
    }));
    setCars(fixedCars);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <div className="p-4 text-gray-200">
      <Title
        title="Manage Cars"
        subtitle="View all listed cars, update their details, or remove them from the booking platform."
      />

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full bg-gray-900 rounded-xl overflow-hidden text-sm">
          <thead className="bg-gray-800 text-left uppercase text-gray-400">
            <tr>
              <th className="py-3 px-4">Car</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car, index) => (
              <tr
                key={index}
                className="border-t border-gray-700 hover:bg-gray-800 transition"
              >
                <td className="py-4 px-4 flex items-center gap-4">
                  <img
                    src={car.image}
                    alt="car"
                    className="w-16 h-16 object-cover rounded-lg border border-gray-700"
                  />
                  <div>
                    <p className="font-semibold">
                      {car.brand} {car.model}
                    </p>
                    <p className="text-sm text-gray-400">
                      {car.seating_capacity} Seater • {car.transmission}
                    </p>
                  </div>
                </td>
                <td className="py-4 px-4">{car.category}</td>
                <td className="py-4 px-4">₹{car.pricePerDay}/day</td>
                <td className="py-4 px-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      car.isAvailable
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}
                  >
                    {car.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td className="py-4 px-4 flex gap-3 items-center">
                  <button
                    title="Toggle Status"
                    className=" m-4 rounded-lg hover:bg-gray-700 transition"
                  >
                    <img
                      src={
                        car.isAvailable
                          ? assets.eye_close_icon
                          : assets.eye_icon
                      }
                      alt="toggle"
                      className="w-14 h-14 object-contain"
                    />
                  </button>
                  <button
                    title="Delete"
                    className=" m-4 rounded-lg hover:bg-red-400 transition"
                  >
                    <img
                      src={assets.delete_icon}
                      alt="delete"
                      className="w-14 h-14 object-contain"
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
