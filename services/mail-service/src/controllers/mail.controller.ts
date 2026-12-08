import { Express, Request, Response } from "express"
import { AppError } from "../utils/appError";
import { setDefaultCACertificates } from "node:tls";
import { sendMailService } from "../services/mail.services";
export interface IMailData{
    email:string,
    subject:string,
    body:string,
    from:string

}

export const sendMailController = async ( req:Request, res:Response)=>{
    
    try{
        // fetch data
       const {email,subject,from,body} = req.body;
    //    validation
    if(!email || !from || !subject || !body){
       throw new AppError(400,"please fill all the details.")
    }
    
    // mail service ko call
    const mailSend = await sendMailService({
        email,
        from,
        body,
        subject
    })


    res.status(200).json({
        success:true,
        message:"email sent successfully"
    })

    }
    catch(error:any){
     console.log("some error occured while sending email", error.message);
     res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Failed to send email",
     });
    }


}
