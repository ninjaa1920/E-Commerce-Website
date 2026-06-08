import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const registerUser=async(req,res)=>{
    try{
        const{name,email,password}=req.body;
        const userExist= await User.findOne({email});
        if(userExist){
            return res.status(400).json({
                message:"User already exists"
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({
            name,
            email,
            password:hashedPassword
        });
        res.status(200).json(user);
    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Server error"
        });
    }
};
export const loginUser=async (req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"User not found"
            });
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                message:"Incorrect password"
            });
        }
        const token=jwt.sign(
            {id:user._id,
             isAdmin: user.isAdmin
            },
            "secretkey",
            {expiresIn:"30d"}
        );
        res.json({
            message:"Login sucessful",
            token
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Server Error"
        });
    }
};