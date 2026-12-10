import { OtpModel } from "../models/otp.model";
import User from "../models/user.model";
import { AppError } from "../utils/appError";
import crypto from "crypto";
import jwt from "jsonwebtoken";
 
interface ISignupData{
    fullName:string,
    Mobile_number:number,
    email:string,
    password:string, 
    role:"User"| "Admin" | "Worker", 
    Otp:string
}

export async function registerUser(data:ISignupData){
 
    const {fullName,Mobile_number,role,email,password,Otp} = data;

    // ab existing user check kro
    const existingUser = await User.findOne({email});

    if(existingUser){
         throw new AppError(409,"email already registered");
    }
    // if not registered then fetch otp
    const latestOtp = await OtpModel.findOne({email:email}).sort({createdAt:-1}); // latest otp mil jayega

    // ab otp verify krenge
    if(!latestOtp){
        throw new AppError(404,"otp not found");
    }

    if(latestOtp.otp !== Otp){
   throw new AppError(422,"otp not matched")
    }

   const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");


    // if otp match signup krwa do
    const newUser = await User.create({
           fullName:fullName,
           email:email,
           Mobile_number:Mobile_number,
           role:role,
           password: hashedPassword
    })
    const payload = {
        email:email,
        role:role,
        userId: newUser._id
    }

    const token = await jwt.sign(payload,process.env.JWT_SECRET!,
        {expiresIn:"15m"})

    const userObj : any= newUser.toObject();
    userObj.token = token
    return userObj;
  // User ki details lo, uske saath token jodo, aur dono bhej do


}
