import express from "express";
import { protect } from "../middleware/auth.js";
import { 
    createBooking, 
    getUserBookings, 
    getOwnerBookings, 
    updateBookingStatus, 
    cancelBooking,
    getBookingStats 
} from "../controller/bookingController.js";

const bookingRouter = express.Router();

// User routes
bookingRouter.post("/create", protect, createBooking);
bookingRouter.get("/user", protect, getUserBookings);
bookingRouter.put("/cancel/:bookingId", protect, cancelBooking);

// Owner routes
bookingRouter.get("/owner", protect, getOwnerBookings);
bookingRouter.put("/status/:bookingId", protect, updateBookingStatus);
bookingRouter.get("/stats", protect, getBookingStats);

export default bookingRouter; 