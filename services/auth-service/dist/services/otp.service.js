"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmailService = sendEmailService;
const axios_1 = __importDefault(require("axios"));
const otp_model_1 = require("../models/otp.model");
const user_model_1 = __importDefault(require("../models/user.model"));
const appError_1 = require("../utils/appError");
const otp_generator_1 = __importDefault(require("otp-generator"));
otp_model_1.OtpModel;
function sendEmailService(data) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        const { fullName, email, Mobile_number, password, role } = data;
        const IsExisting = yield user_model_1.default.findOne({ email: data.email });
        if (IsExisting) {
            throw new appError_1.AppError(409, "email is already registered");
        }
        // signup page pe click krne se otp aata h, na ki signup
        // 1. otp generate 
        // 2. send otp 
        const newOtp = yield otp_generator_1.default.generate(4, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        });
        // save otp in db
        const otpDoc = yield otp_model_1.OtpModel.create({
            email: String(email),
            otp: newOtp
        });
        // abeyy email save krenge sath mein tb na email k according otp verify krenge 
        const Maildata = {
            email: email,
            subject: "For otp-verification",
            from: "Servora",
            body: `<div style="background:#f5f5f7; padding:40px 15px; font-family:Arial,sans-serif;">
    <div style="max-width:450px; margin:auto; background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; padding:30px;">

        <h1 style="text-align:center; color:#111827; margin:0;">
            Shop<span style="color:#4f46e5;">Z</span>
        </h1>

        <hr style="border:0; border-top:1px solid #eeeeee; margin:25px 0;">

        <h2 style="text-align:center; color:#111827; font-size:22px;">
            Verify your email address
        </h2>

        <p style="color:#6b7280; font-size:14px; line-height:1.7; text-align:center;">
            Welcome to ShopZ! Use the verification code below to complete your email verification.
        </p>

        <div style="background:#eef2ff; border:1px solid #e0e7ff; border-radius:8px; padding:25px; text-align:center; margin:25px 0;">

            <p style="font-size:11px; color:#6b7280; letter-spacing:2px; margin:0 0 12px;">
                YOUR VERIFICATION CODE
            </p>

            <strong style="font-size:36px; letter-spacing:8px; color:#4f46e5;">
            ${newOtp}
            </strong>

        </div>

        <p style="font-size:13px; color:#6b7280; line-height:1.7;">
            For your security, please do not share this OTP with anyone. If you did not request this code, you can safely ignore this email.
        </p>

        <p style="font-size:14px; color:#374151; line-height:1.6; margin-top:25px;">
            Best regards,<br>
            <strong>Shubham Jha</strong><br>
            Founder, ShopZ
        </p>

        <hr style="border:0; border-top:1px solid #eeeeee; margin:25px 0;">

        <p style="text-align:center; font-size:12px; color:#9ca3af; line-height:1.8;">
            Need assistance?<br>
            <a href="mailto:Shubhamjha493@gmail.com" style="color:#4f46e5; text-decoration:none;">
                Shubhamjha493@gmail.com
            </a>
            <br><br>
            &copy; ${new Date().getFullYear()} ShopZ. All rights reserved.
        </p>

    </div>
</div>`
        };
        try {
            yield axios_1.default.post("http://localhost:5000/api/v1/send-mail", Maildata, {
                timeout: 10000,
            });
        }
        catch (error) {
            if (axios_1.default.isAxiosError(error)) {
                const downstreamMessage = ((_b = (_a = error.response) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.message) || error.message;
                console.error("Mail service request failed:", downstreamMessage);
                throw new appError_1.AppError(((_c = error.response) === null || _c === void 0 ? void 0 : _c.status) || 502, `Mail service: ${downstreamMessage}`);
            }
            throw error;
        }
        return { email, message: "OTP sent" };
    });
}
