import express , {Request ,Response} from "express";
import User, { IUser } from "../models/user.model";
import { AppError } from "../utils/appError";
import { log } from "console";
AppError

async function signUp(req:Request,res:Response){
  try{
   const {fullName,email,password,Mobile_number,role} = req.body;

   // maan lo koi data agr nhi aata h

   if(!email || !password || !Mobile_number || !role || !fullName){
    return res.status(400).json({
        status:false,
        message:"Please fill all the details"
    })
   }

   if(password.length < 8){
    throw new AppError(422,"Password should have minimum 8 digits");
   }

   const alreadyExisting = await User.findOne(email);

   if(alreadyExisting){
    return res.status(400).json({
     message:"User already exists"

         })

}
  }
  catch(error:any){

       console.log(error);
    res.status(error.statusCode || 500) 
    
  }


}