"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
if (!process.env.PORT) {
    throw new Error("PORT not present in env");
}
if (!process.env.MONGO_URI) {
    throw new Error("MONGO URI is not present");
    process.exit(1);
}
const config = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI
};
exports.default = config;
