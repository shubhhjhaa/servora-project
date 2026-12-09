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
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmailController = sendEmailController;
exports.signUp = signUp;
const appError_1 = require("../utils/appError");
const otp_service_1 = require("../services/otp.service"); // bczz service ko neeche call krenge 
appError_1.AppError;
function sendEmailController(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { fullName, email, password, Mobile_number, role } = req.body;
            // maan lo koi data agr nhi aata h
            if (!email || !password || !Mobile_number || !role || !fullName) {
                return res.status(400).json({
                    status: false,
                    message: "Please fill all the details"
                });
            }
            if (password.length < 8) {
                throw new appError_1.AppError(422, "Password should have minimum 8 digits");
            }
            // service call krna h
            const newOtp = yield (0, otp_service_1.sendEmailService)({ fullName, email, password, Mobile_number, role });
            // register user naaam k function tmhe ek otp dega 
            res.status(201).json({
                success: true,
                message: "otp send successfully",
                data: newOtp
            });
        }
        catch (error) {
            console.log(error);
            res.status(error.statusCode || 500).json({
                success: false,
                message: error.message || "Internal server error "
            });
        }
    });
}
function signUp(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { fullName, Mobile_number, email, password, role, Otp } = req.body;
            if (!email || !Mobile_number || !role || !password || !Otp || !fullName) {
                return res.status(400).json({
                    message: "something went wrong"
                });
            }
            if (Otp.length < 4) {
                return res.status(400).json({
                    message: "invalid otp"
                });
            }
            if (password.length < 8) {
                throw new appError_1.AppError(422, "Password should have minimum 8 digits");
            }
            // data fetch ho gya h and validation bhi lga diya h
            // call to signup service 
            const ;
        }
        catch (error) {
        }
    });
}
