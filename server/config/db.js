import mongoose from "mongoose";
const connectDB=async()=>{
    try{
        await mongoose.connect("mongodb+srv://Debayan:Debayan%401904@cluster0.kbgkw0u.mongodb.net/ecommerce?retryWrites=true&w=majority");
        console.log("connected db");
    } catch(error){
        console.log(error);
        process.exit(1);
    }
};
export default connectDB;