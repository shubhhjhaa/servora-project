import mongoose from "mongoose";
import config from "./config";

async function connectDB(){
    try{
    await mongoose.connect(config.MONGO_URI)
    console.log("db is connected successfully");

    }
    catch(error){
      console.error("db not connected", error);
      throw error;
    }
    

}
export default connectDB;
