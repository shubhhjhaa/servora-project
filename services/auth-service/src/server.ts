import { log } from "node:console";
import app from "./app";
import config from "./config/config";
import connectDB from "./config/db";

connectDB();


app.listen(config.PORT,()=>{
    console.log("Server is running");
    
}) 
