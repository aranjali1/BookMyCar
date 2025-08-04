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
        await imagekit.upload({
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