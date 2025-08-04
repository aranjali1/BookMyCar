import React, { useEffect, useState } from 'react';
import { dummyMyBookingsData } from '../../assets/assets';
import Title from '../../components/Title';

const ManageBook = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    setBookings(dummyMyBookingsData);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="p-4 text-gray-200">
      <Title
        title="Manage Bookings"
        subtitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
      />

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full bg-gray-900 rounded-xl overflow-hidden text-sm">
          <thead className="bg-gray-800 text-left uppercase text-gray-400">
            <tr>
              <th className="py-3 px-4">Car</th>
              <th className="py-3 px-4">Date Range</th>
              <th className="py-3 px-4">Total</th>
              <th className="py-3 px-4">Payment</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr
                key={index}
                className="border-t border-gray-700 hover:bg-gray-800 transition"
              >
                {/* Car Info */}
                <td className="py-4 px-4 flex items-center gap-4">
                  <img
                    src={booking.car.image}
                    alt="car"
                    className="w-20 h-20 object-cover rounded-lg border border-gray-700"
                  />
                  <div>
                    <p className="font-semibold">
                      {booking.car.brand} {booking.car.model}
                    </p>
                  </div>
                </td>

                {/* Date Range */}
                <td className="py-4 px-4">
                  {booking.pickupDate.split('T')[0]} to {booking.returnDate.split('T')[0]}
                </td>

                {/* Total Price */}
                <td className="py-4 px-4">₹{booking.price}</td>

                {/* Payment Type */}
                <td className="py-4 px-4">
                  <span className="px-2 py-1 bg-yellow-500 text-white text-xs rounded-full">
                    Offline
                  </span>
                </td>

                {/* Status / Actions */}
                <td className="py-4 px-4">
                  {booking.status === 'pending' ? (
                    <select
                      value={booking.status}
                      className="bg-gray-800 border border-gray-600 text-white px-2 py-1 rounded-md"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirm</option>
                      <option value="cancelled">Cancel</option>
                    </select>
                  ) : (
                    <span
                      className={`px-2 py-1 text-xs rounded-full font-medium ${
                        booking.status === 'confirmed'
                          ? 'bg-green-500 text-white'
                          : booking.status === 'cancelled'
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-500 text-white'
                      }`}
                    >
                      {booking.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBook;
