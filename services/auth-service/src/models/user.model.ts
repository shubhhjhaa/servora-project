import mongoose from "mongoose";
import { Interface } from "node:readline";

// ab interface define keo -> object ka structure define kro...unmein ky prop hongi woh sb 

export interface IUser {
   fullName:String,
   email:String,
   Mobile_number:Number,
   password:String,
   role:"User" | "Worker" | "Admin"
}

const UserSchema = new mongoose.Schema <IUser> ({

fullName:{
    type:String,
    required:[true,"name is required"],


},
email:{
 
    type:String,
    required:[true,"It is required"],
    unique:[true,"It is required"]

},
password:{
 
    type:String,
    required:[true,"It is required"],
    unique:[true,"It is required"]

},
Mobile_number:{
 
    type:Number,
    required:[true,"It is required"],
    unique:[true,"It is required"]

},

role:{
    type:String,
    enum:["User","Admin","Worker"]
}


},{timestamps:true})

const User = mongoose.model("user",UserSchema);

export default User;