import { transporter } from "../config/mail";
import { IMailData } from "../controllers/mail.controller";


export async function sendMailService(data:IMailData) {
      // mail bhejne k logic likho yha pe 
    let info =   await transporter.sendMail({
        from: `${data.from} <${process.env.MAIL_USER}>`,
        to:data.email,
        subject:data.subject,
        html:data.body
      })
      return info;
}
