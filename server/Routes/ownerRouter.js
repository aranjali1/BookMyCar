import express from "express";
import { protect } from "../middleware/auth.js";
import { addCar, changeToOwner } from "../controller/ownerController.js";
import upload from "../middleware/multer.js"

const ownerRouter=express.Router();

ownerRouter.post("/change-role",protect,changeToOwner)
ownerRouter.post("/add-car", upload.single("image"), protect, addCar)

export default ownerRouter;