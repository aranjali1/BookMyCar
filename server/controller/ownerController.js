import User from "../models/User.js";
import fs from 'fs'
import imagekit from "../configs/imageKit.js";
import Car from "../models/Car.js"

export const changeToOwner=async(req,res)=>{
    try{
        const {_id}=req.user;
        await User.findByIdAndUpdate(_id,{role:"owner"});
        res.json({success:true, message:"you are the owner"})
    }catch(err){
     console.log(err.message);
     res.json({success:false, message:err.message})
    }
}

//api to list car
export const addCar=async(req,res)=>{
    try{
        const {_id}=req.user;
        let car=JSON.parse(req.body.carData);
        const imageFile=req.file;

        const fileBuffer=fs.readFileSync(imageFile.path);
        const response = await imagekit.upload({
            file:fileBuffer,
            fileName:imageFile.originalname,
            folder:'/cars'
        })

        // For URL Generation, works for both images and videos
        var imageURL = imagekit.url({
        path : response.filePath,
        transformation : [
            {width:'1280'},
            {quality:'auto'},
            {format:'webp'}
        ]
        });

        const image=imageURL;
        await Car.create({...car,owner:_id,image})

        res.json({success:true,message:"car added"})

    }catch(err){
    console.log(err.message);
     res.json({success:false, message:err.message})
    }
}

// Get owner dashboard stats
export const getDashboardStats = async (req, res) => {
    try {
        const ownerId = req.user._id;

        // Get car stats
        const totalCars = await Car.countDocuments({ owner: ownerId });
        const availableCars = await Car.countDocuments({ 
            owner: ownerId, 
            isAvailable: true 
        });

        // Get booking stats
        const Booking = (await import('../models/Booking.js')).default;
        const totalBookings = await Booking.countDocuments({ owner: ownerId });
        const pendingBookings = await Booking.countDocuments({ 
            owner: ownerId, 
            status: 'pending' 
        });
        const confirmedBookings = await Booking.countDocuments({ 
            owner: ownerId, 
            status: 'confirmed' 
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
                totalCars,
                availableCars,
                totalBookings,
                pendingBookings,
                confirmedBookings,
                monthlyRevenue
            }
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};