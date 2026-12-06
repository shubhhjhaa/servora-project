import { log } from "node:console";
import app from "./app";
import dotenv from "dotenv";
dotenv.config();

app.listen(5000,()=>{
    console.log("Mail service is running at port 5000");
    
})