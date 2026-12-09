"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const UserSchema = new mongoose_1.default.Schema({
    fullName: {
        type: String,
        required: [true, "name is required"],
    },
    email: {
        type: String,
        required: [true, "It is required"],
        unique: [true, "It is required"]
    },
    password: {
        type: String,
        required: [true, "It is required"],
        unique: [true, "It is required"]
    },
    Mobile_number: {
        type: Number,
        required: [true, "It is required"],
        unique: [true, "It is required"]
    },
    role: {
        type: String,
        enum: ["User", "Admin", "Worker"]
    }
}, { timestamps: true });
const User = mongoose_1.default.model("user", UserSchema);
exports.default = User;
