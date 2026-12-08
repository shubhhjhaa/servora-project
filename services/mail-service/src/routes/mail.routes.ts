import express from "express";
import { expectFailure } from "node:test";
import { sendMailController } from "../controllers/mail.controller";
const mailRouter = express.Router();

mailRouter.post("/send-mail",sendMailController);

export default mailRouter;