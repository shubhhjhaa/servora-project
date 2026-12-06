import express from "express";
import proxy from "express-http-proxy"
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use("/api/v1/auth",proxy("http://localhost:3001"))

const port = process.env.PORT;

app.listen(port,()=>{
   console.log("gateway service is running");
   
})


export default app;
