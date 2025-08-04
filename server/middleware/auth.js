import User from "../models/User.js";
import jwt from "jsonwebtoken";


export const protect=async(req, res, next) => {
    let token=req.headers.authorization;
    if(!token || !token.startsWith('Bearer ')){
        return res.status(401).json({success:false, message:'Not authorized, no token'})
    }

    try{
        token=token.split(' ')[1];
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        const user=await User.findById(decoded.id).select('-password');
        if(!user){
            return res.status(401).json({success:false, message:'Not authorized, invalid token'})
        }
        req.user=user;
        next();

    }catch(err){
        console.error(err);
        res.status(500).json({success:false, message:'not authorized, token failed'});
    }
}