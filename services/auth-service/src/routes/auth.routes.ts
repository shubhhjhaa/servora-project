import express from "express";
import { signUp } from "../controllers/auth.Controller";

const Router = express.Router();

Router.post("/signup",signUp);

export default Router;
