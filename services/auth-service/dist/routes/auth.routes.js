"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_Controller_1 = require("../controllers/auth.Controller");
const Router = express_1.default.Router();
Router.post("/sendEmail", auth_Controller_1.sendEmailController);
exports.default = Router;
