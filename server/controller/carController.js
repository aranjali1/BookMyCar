import Car from "../models/Car.js";
import User from "../models/User.js";

// Get all available cars with filtering
export const getAllCars = async (req, res) => {
    try {
        const { 
            location, 
            category, 
            brand, 
            minPrice, 
            maxPrice, 
            fuelType, 
            transmission,
            seatingCapacity,
            page = 1,
            limit = 10
        } = req.query;

        const filter = { isAvailable: true };

        // Apply filters
        if (location) filter.location = { $regex: location, $options: 'i' };
        if (category) filter.category = category;
        if (brand) filter.brand = { $regex: brand, $options: 'i' };
        if (fuelType) filter.fuel_type = fuelType;
        if (transmission) filter.transmission = transmission;
        if (seatingCapacity) filter.seating_capacity = parseInt(seatingCapacity);
        if (minPrice || maxPrice) {
            filter.pricePerDay = {};
            if (minPrice) filter.pricePerDay.$gte = parseInt(minPrice);
            if (maxPrice) filter.pricePerDay.$lte = parseInt(maxPrice);
        }

        const skip = (page - 1) * limit;

        const cars = await Car.find(filter)
            .populate('owner', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Car.countDocuments(filter);

        res.json({
            success: true,
            cars,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limit),
                totalCars: total,
                hasNext: skip + cars.length < total,
                hasPrev: page > 1
            }
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get car by ID
export const getCarById = async (req, res) => {
    try {
        const { id } = req.params;
        const car = await Car.findById(id).populate('owner', 'name email');
        
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }

        res.json({ success: true, car });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get owner's cars
export const getOwnerCars = async (req, res) => {
    try {
        const ownerId = req.user._id;
        const cars = await Car.find({ owner: ownerId }).sort({ createdAt: -1 });
        
        res.json({ success: true, cars });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update car availability
export const updateCarAvailability = async (req, res) => {
    try {
        const { carId } = req.params;
        const { isAvailable } = req.body;
        const ownerId = req.user._id;

        const car = await Car.findById(carId);
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }

        if (car.owner.toString() !== ownerId.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        car.isAvailable = isAvailable;
        await car.save();

        res.json({ success: true, car });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete car
export const deleteCar = async (req, res) => {
    try {
        const { carId } = req.params;
        const ownerId = req.user._id;

        const car = await Car.findById(carId);
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }

        if (car.owner.toString() !== ownerId.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        await Car.findByIdAndDelete(carId);

        res.json({ success: true, message: 'Car deleted successfully' });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get car statistics for dashboard
export const getCarStats = async (req, res) => {
    try {
        const ownerId = req.user._id;

        const totalCars = await Car.countDocuments({ owner: ownerId });
        const availableCars = await Car.countDocuments({ 
            owner: ownerId, 
            isAvailable: true 
        });
        const rentedCars = await Car.countDocuments({ 
            owner: ownerId, 
            isAvailable: false 
        });

        // Get cars by category
        const carsByCategory = await Car.aggregate([
            { $match: { owner: ownerId } },
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        res.json({
            success: true,
            stats: {
                totalCars,
                availableCars,
                rentedCars,
                carsByCategory
            }
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
}; 