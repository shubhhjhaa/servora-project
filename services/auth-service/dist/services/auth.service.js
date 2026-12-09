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
exports.registerUser = registerUser;
const otp_model_1 = require("../models/otp.model");
const user_model_1 = __importDefault(require("../models/user.model"));
const appError_1 = require("../utils/appError");
const crypto_1 = __importDefault(require("crypto"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
function registerUser(data) {
    return __awaiter(this, void 0, void 0, function* () {
        const { fullName, Mobile_number, role, email, password, Otp } = data;
        // ab existing user check kro
        const existingUser = yield user_model_1.default.findOne({ email });
        if (existingUser) {
            throw new appError_1.AppError(409, "email already registered");
        }
        // if not registered then fetch otp
        const latestOtp = yield otp_model_1.OtpModel.findOne({ email: email }).sort({ createdAt: -1 }); // latest otp mil jayega
        // ab otp verify krenge
        if (!latestOtp) {
            throw new appError_1.AppError(404, "otp not found");
        }
        if (latestOtp.otp !== Otp) {
            throw new appError_1.AppError(422, "otp not matched");
        }
        const hashedPassword = crypto_1.default.createHash("sha256").update(password).digest("hex");
        // if otp match signup krwa do
        const newUser = yield user_model_1.default.create({
            fullName: fullName,
            email: email,
            role: role,
            password: hashedPassword
        });
        const payload = {
            email: email,
            role: role,
            userId: newUser._id
        };
        const token = yield jsonwebtoken_1.default.sign(payload, process.env.SECRET, { expiresIn: "15m" });
        const userObj = newUser.toObject();
        return Object.assign(Object.assign({}, userObj), { token });
        // User ki details lo, uske saath token jodo, aur dono bhej do
    });
}
