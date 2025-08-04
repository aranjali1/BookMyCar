import React, { useEffect, useState } from 'react';
import Title from '../../components/Title';
import { bookingAPI } from '../../services/api.js';
import { formatPrice, formatDate, getBookingStatusColor } from '../../services/api.js';

const ManageBook = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await bookingAPI.getOwnerBookings();
      if (response.success) {
        setBookings(response.bookings || []);
      } else {
        setError('Failed to load bookings');
      }
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      const response = await bookingAPI.updateBookingStatus(bookingId, newStatus);
      if (response.success) {
        // Update the booking in the local state
        setBookings(prevBookings => 
          prevBookings.map(booking => 
            booking._id === bookingId 
              ? { ...booking, status: newStatus }
              : booking
          )
        );
        alert(`Booking ${newStatus} successfully`);
      } else {
        alert('Failed to update booking status');
      }
    } catch (err) {
      console.error('Error updating booking status:', err);
      alert('Failed to update booking status');
    }
  };

  const calculateTotalDays = (pickupDate, returnDate) => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="p-4 text-gray-200">
        <Title
          title="Manage Bookings"
          subtitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
        />
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-gray-200">
        <Title
          title="Manage Bookings"
          subtitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
        />
        <div className="text-center py-12">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={fetchBookings}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 text-gray-200">
      <Title
        title="Manage Bookings"
        subtitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
      />

      {bookings.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">No bookings found yet.</p>
          <p className="text-gray-500 text-sm">Bookings will appear here when customers make reservations.</p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full bg-gray-900 rounded-xl overflow-hidden text-sm">
            <thead className="bg-gray-800 text-left uppercase text-gray-400">
              <tr>
                <th className="py-3 px-4">Car</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Date Range</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking._id}
                  className="border-t border-gray-700 hover:bg-gray-800 transition"
                >
                  {/* Car Info */}
                  <td className="py-4 px-4 flex items-center gap-4">
                    <img
                      src={booking.car.image}
                      alt={`${booking.car.brand} ${booking.car.model}`}
                      className="w-20 h-20 object-cover rounded-lg border border-gray-700"
                    />
                    <div>
                      <p className="font-semibold">
                        {booking.car.brand} {booking.car.model}
                      </p>
                      <p className="text-sm text-gray-400">
                        {booking.car.category} • {booking.car.year}
                      </p>
                    </div>
                  </td>

                  {/* Customer Info */}
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium">{booking.user.name}</p>
                      <p className="text-sm text-gray-400">{booking.user.email}</p>
                    </div>
                  </td>

                  {/* Date Range */}
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium">{formatDate(booking.pickupDate)}</p>
                      <p className="text-sm text-gray-400">to {formatDate(booking.returnDate)}</p>
                      <p className="text-xs text-gray-500">
                        {calculateTotalDays(booking.pickupDate, booking.returnDate)} days
                      </p>
                    </div>
                  </td>

                  {/* Total Price */}
                  <td className="py-4 px-4">
                    <p className="font-semibold">{formatPrice(booking.price)}</p>
                    <p className="text-sm text-gray-400">
                      {formatPrice(booking.car.pricePerDay)}/day
                    </p>
                  </td>

                  {/* Payment Status */}
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      booking.paymentStatus === 'paid' 
                        ? 'bg-green-500 text-white' 
                        : booking.paymentStatus === 'pending'
                        ? 'bg-yellow-500 text-white'
                        : 'bg-gray-500 text-white'
                    }`}>
                      {booking.paymentStatus}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${getBookingStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4">
                    {booking.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStatusUpdate(booking._id, 'confirmed')}
                          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded-md transition"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(booking._id, 'cancelled')}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded-md transition"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'completed')}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md transition"
                      >
                        Mark Complete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageBook;
