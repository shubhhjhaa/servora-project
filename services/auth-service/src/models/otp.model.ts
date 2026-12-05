import mongoose from "mongoose"

interface Iotp{
    email:string,
 otp:string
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
    }
})

export const Otp = mongoose.model<Iotp>("otp",otpSchema);