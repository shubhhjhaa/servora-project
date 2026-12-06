import express from "express";
import { sendEmailController } from "../controllers/auth.Controller";

const Router = express.Router();

Router.post("/sendEmail ",sendEmailController);

export default Router;
