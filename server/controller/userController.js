import User from "../models/User.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


//generate jwt token
const generateToken=(id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET, { expiresIn: '7d' })
}


export const registerUser=async(req,res)=>{
     try{
       const {name,email,password}=req.body;

       if(!name || !email || !password){
          return res.json({success:false, message: 'Fill all the fields'})
       }
       if (password.length < 3) {
            return res.json({ success: false, message: 'Password must be at least 3 characters long' });
        }
       const userExists= await User.findOne({email});
       if(userExists){
        return res.json({success:false, message:'User already exists'})
       }

       const hashedPass=await bcrypt.hash(password, 10)
       const user= await User.create({name, email, password:hashedPass})

      const token= generateToken(user._id.toString())
      res.json({success:true,token})


     }catch(e){
        console.log(e.message);
        res.json({success:false,message:e.message}); 
     }
};

//login user
export const loginUser=async(req,res)=>{
    try{
        const {email,password}=req.body
        const user=await User.findOne({email});
        if(!user){
            return res.json({success:false, message:'User not found'})
        }
        const isMatch=await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.json({success:false, message:'Invalid credentials'})
        }
        const token=generateToken(user._id.toString());
        res.json({success:true,token,user});

    }catch(err){
        console.log(err.message);
        res.json({success:false, message:err.message});
    }

};

export const getUserData=async(req,res)=>{
    try{
        const {user}=req;
        res.json({success:true, user});
    }catch(err){
        console.log(err.message);
        res.json({success:false, message:err.message});
    }
}