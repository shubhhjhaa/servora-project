import express , {Request ,Response} from "express";
import User, { IUser } from "../models/user.model";
import { AppError } from "../utils/appError";
import { log } from "console";
import { sendEmailService } from "../services/otp.service"; // bczz service ko neeche call krenge 
import { apiResponse } from "../types/apiResponse.types";
import { responseEncoding } from "axios";
import { registerUser } from "../services/auth.service";
AppError

export async function sendEmailController(req:Request,res:Response){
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

  // service call krna h
  const newOtp = await sendEmailService({fullName,email,password,Mobile_number,role})
   // register user naaam k function tmhe ek otp dega 

   res.status(201).json({
   success:true,
   message:"otp send successfully",
   data:newOtp
   }as apiResponse<typeof newOtp>)


}
  
  catch(error:any){
   console.log(error);
    res.status(error.statusCode || 500).json({
    success: false,
    message:error.message || "Internal server error "
  })
  }

}

export async function signUp(req:Request,res:Response){
  
  try{
        const {fullName,Mobile_number,email, password, role, Otp}  = req.body;

      if(!email || !Mobile_number || !role || !password || !Otp || !fullName){
         return res.status(400).json({
          message:"something went wrong"
         })
      }
      if(Otp.length<4){
        return res.status(400).json({
          message:"invalid otp"
        })
      }
      if(password.length < 8){
    throw new AppError(422,"Password should have minimum 8 digits");
   }
       
      // data fetch ho gya h and validation bhi lga diya h
      // call to signup service 
      const newUser = await registerUser({fullName,email,Mobile_number,role,Otp,password})
    
      res.status(201).json({
        message:"User created successfully",
        name:fullName,
        email:email
      })
  }
  catch(error:any){
   console.log("some error occured")
  }


}