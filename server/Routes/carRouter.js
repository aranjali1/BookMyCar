import express from "express";
import { protect } from "../middleware/auth.js";
import { 
    getAllCars, 
    getCarById, 
    getOwnerCars, 
    updateCarAvailability, 
    deleteCar,
    getCarStats 
} from "../controller/carController.js";

const carRouter = express.Router();

// Public routes
carRouter.get("/", getAllCars);
carRouter.get("/:id", getCarById);

// Protected routes (owner only)
carRouter.get("/owner/cars", protect, getOwnerCars);
carRouter.put("/availability/:carId", protect, updateCarAvailability);
carRouter.delete("/:carId", protect, deleteCar);
carRouter.get("/owner/stats", protect, getCarStats);

export default carRouter; 