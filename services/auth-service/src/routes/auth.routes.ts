import express from "express";
import { sendEmailController, signUp } from "../controllers/auth.Controller";

const Router = express.Router();

Router.post("/sendEmail",sendEmailController);
Router.post("/signup",signUp);
export default Router;
