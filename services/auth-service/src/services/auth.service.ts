import { Otp } from "../models/otp.model";
import User from "../models/user.model"
import { AppError } from "../utils/appError";
import otp from "otp-generator"
Otp
interface IUserData {
   fullName:String,
   email:String,
   Mobile_number:Number,
   password:String,
   role:"User" | "Worker" | "Admin"
}

export async function sendEmailService(data:IUserData){
   
    const {fullName, email,Mobile_number,password,role } = data;


    const IsExisting = await User.findOne({email:data.email})
     if(IsExisting){
        throw new AppError(409,"email is already registered");
     } 
     
    // signup page pe click krne se otp aata h, na ki signup

    // 1. otp generate 
    // 2. send otp 
    
    const newOtp = await otp.generate(4,{
        upperCaseAlphabets:false,
        lowerCaseAlphabets:false,
        specialChars:false
    });

    // save otp in db

    const otpDoc = await Otp.create({
        email:String(email),
        otp:newOtp
    })
    // abeyy email save krenge sath mein tb na email k according otp verify krenge 

    return otpDoc;


}

