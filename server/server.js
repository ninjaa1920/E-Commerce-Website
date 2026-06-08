import express from "express";
import productRoutes from "./routes/productRoutes.js";
import connectDB from "./config/db.js";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js"
import cartRoutes from "./routes/cartRoutes.js"

const app=express();
connectDB();
app.use(cors());
app.use(express.json());

app.use("/api/products",productRoutes);
app.get("/",(req,res)=>{
    res.send("Server is running");
});
app.use("/api/cart", cartRoutes);
app.use("/api/auth", authRoutes);
app.listen(5000,()=>{
    console.log("Server started on 5000");
});