import React, { useEffect, useState } from 'react';
import { dummyMyBookingsData, assets } from '../assets/assets';
import Title from '../components/Title';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    setBookings(dummyMyBookingsData);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-[#f1f5f9] dark:bg-[#0f172a] px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <Title title="My Bookings" subtitle="View and manage all your car bookings" />

        <div className="space-y-6">
          {bookings.map((booking, index) => (
            <div
              key={booking._id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-md flex flex-col md:flex-row items-start md:items-center gap-6"
            >
              {/* Left: Car Image & Info */}
              <div className="flex items-center gap-4 w-full md:w-1/3">
                <img
                  src={booking.car.image}
                  alt={`${booking.car.brand} ${booking.car.model}`}
                  className="w-40 h-28 object-cover rounded-xl"
                />
                <div>
                  <h2 className="font-semibold text-lg text-gray-900 dark:text-white">
                    {booking.car.brand} {booking.car.model}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {booking.car.year} • {booking.car.category}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{booking.car.location}</p>
                </div>
              </div>

              {/* Center: Rental Info */}
              <div className="flex flex-col gap-2 w-full md:w-1/3">
                <div className="flex items-start gap-2">
                  <img src={assets.calendar_icon_colored} alt="calendar" className="w-5 h-5 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Rental Period</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {booking.pickupDate.split('T')[0]} - {booking.returnDate.split('T')[0]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <img src={assets.location_icon_colored} alt="location" className="w-5 h-5 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Pickup Location</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{booking.car.location}</p>
                  </div>
                </div>

                <div>
                  <span
                    className={`inline-block px-3 py-1 text-xs rounded-full font-medium mt-2 ${
                      booking.status === 'confirmed'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-yellow-100 text-yellow-600'
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
              </div>

              {/* Right: Price & Booking Date */}
              <div className="flex flex-col items-start md:items-end w-full md:w-1/3">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Price</p>
                <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  ₹{booking.price}
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Booked on {booking.createdAt.split('T')[0]}
                </p>
                <p className="text-xs text-gray-400">Booking #{index + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
