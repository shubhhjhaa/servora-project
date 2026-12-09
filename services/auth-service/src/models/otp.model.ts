import mongoose from "mongoose"

interface Iotp{
    email:string,
 otp:string,
 createdAt:Date
}

const otpSchema = new mongoose.Schema<Iotp>({
    email:{
        type:String,
        required:true
    },
    otp:{
        type:String,
        required:true,
        maxlength:4
    },
    createdAt:{ // otp khud 5 min baad expire ho jayega 
        type:Date,
        default : Date.now,
        expires:5*60
    }
})

export const OtpModel = mongoose.model<Iotp>("otp",otpSchema);