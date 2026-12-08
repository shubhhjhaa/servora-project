import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Load settings before creating the transporter (server imports this module
// through the app before its own dotenv.config call can run).
dotenv.config();

const user = process.env.MAIL_USER;
const pass = process.env.MAIL_PASS;

if (!user || !pass) {
    throw new Error("MAIL_USER and MAIL_PASS must be configured for the mail service");
}

// transporter -> backend se smtp server k through user ko email bhejta h

export const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.MAIL_PORT || 587),
    secure: process.env.MAIL_SECURE === "true",
    auth: { user, pass },
});
