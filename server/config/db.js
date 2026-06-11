import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        mongoose.connection.on("connected", ()=>console.log("Database Conneted"))
        await mongoose.connect(process.env.MONGO_URI)
    } catch(error){
        console.error("Database connection failed:", error.message)
    }
}
export default connectDB;