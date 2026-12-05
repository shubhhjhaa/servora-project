import mongoose from "mongoose";
import config from "./config";
import { error, log } from "console";

async function connectDB(){
    try{
    await mongoose.connect(config.MONGO_URI)
    console.log("db is connected successfully");

    }
    catch(error){
        if(error instanceof Error){
      console.log("db not connected",error.message);
      process.exit(1)}
      else{
        console.log("auth service db connection failed with some unknown error",error);
        
      }
    };
    

}
export default connectDB;