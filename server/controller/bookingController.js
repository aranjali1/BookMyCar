import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";

// Create a new booking
export const createBooking = async (req, res) => {
    try {
        const { carId, pickupDate, returnDate, pickupLocation } = req.body;
        const userId = req.user._id;

        // Validate input
        if (!carId || !pickupDate || !returnDate || !pickupLocation) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        // Check if car exists and is available
        const car = await Car.findById(carId);
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }

        if (!car.isAvailable) {
            return res.status(400).json({ success: false, message: 'Car is not available' });
        }

        // Check for date conflicts
        const existingBooking = await Booking.findOne({
            car: carId,
            status: { $in: ['pending', 'confirmed'] },
            $or: [
                {
                    pickupDate: { $lte: new Date(returnDate) },
                    returnDate: { $gte: new Date(pickupDate) }
                }
            ]
        });

        if (existingBooking) {
            return res.status(400).json({ success: false, message: 'Car is already booked for these dates' });
        }

        // Calculate total days and price
        const startDate = new Date(pickupDate);
        const endDate = new Date(returnDate);
        const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
        const totalPrice = car.pricePerDay * totalDays;

        // Create booking
        const booking = await Booking.create({
            car: carId,
            user: userId,
            owner: car.owner,
            pickupDate: startDate,
            returnDate: endDate,
            pickupLocation,
            totalDays,
            price: totalPrice
        });

        // Populate car and user details
        await booking.populate('car user owner');

        res.status(201).json({ success: true, booking });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get user's bookings
export const getUserBookings = async (req, res) => {
    try {
        const userId = req.user._id;
        const bookings = await Booking.find({ user: userId })
            .populate('car')
            .populate('owner', 'name email')
            .sort({ createdAt: -1 });

        res.json({ success: true, bookings });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get owner's bookings (for admin dashboard)
export const getOwnerBookings = async (req, res) => {
    try {
        const ownerId = req.user._id;
        const bookings = await Booking.find({ owner: ownerId })
            .populate('car')
            .populate('user', 'name email')
            .sort({ createdAt: -1 });

        res.json({ success: true, bookings });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update booking status (for owners/admins)
export const updateBookingStatus = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const { status } = req.body;
        const ownerId = req.user._id;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        // Check if user is the owner of the car
        if (booking.owner.toString() !== ownerId.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        booking.status = status;
        await booking.save();

        await booking.populate('car user');

        res.json({ success: true, booking });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Cancel booking (for users)
export const cancelBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const userId = req.user._id;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        // Check if user owns the booking
        if (booking.user.toString() !== userId.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        booking.status = 'cancelled';
        await booking.save();

        res.json({ success: true, message: 'Booking cancelled successfully' });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get booking statistics for dashboard
export const getBookingStats = async (req, res) => {
    try {
        const ownerId = req.user._id;

        const totalBookings = await Booking.countDocuments({ owner: ownerId });
        const pendingBookings = await Booking.countDocuments({ 
            owner: ownerId, 
            status: 'pending' 
        });
        const confirmedBookings = await Booking.countDocuments({ 
            owner: ownerId, 
            status: 'confirmed' 
        });
        const completedBookings = await Booking.countDocuments({ 
            owner: ownerId, 
            status: 'completed' 
        });

        // Calculate monthly revenue
        const currentMonth = new Date();
        currentMonth.setDate(1);
        currentMonth.setHours(0, 0, 0, 0);

        const monthlyBookings = await Booking.find({
            owner: ownerId,
            status: 'confirmed',
            createdAt: { $gte: currentMonth }
        });

        const monthlyRevenue = monthlyBookings.reduce((total, booking) => total + booking.price, 0);

        res.json({
            success: true,
            stats: {
                totalBookings,
                pendingBookings,
                confirmedBookings,
                completedBookings,
                monthlyRevenue
            }
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
}; 