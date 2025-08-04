import express from "express";
import "dotenv/config";
import cors from "cors";
import { connect } from "mongoose";
import connectDB from "./configs/db.js";
import userRouter from "./Routes/userRouter.js";
import ownerRouter from "./Routes/ownerRouter.js";

//initialize express app
const app=express();

//connect to MongoDB
await connectDB();

//middleware
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('Welcome to the API');
})
app.use('/api/user', userRouter);
app.use('/api/owner',ownerRouter); 

const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
});