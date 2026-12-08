import express from "express";
import mailRouter from "./routes/mail.routes";
mailRouter
const app = express();

app.use(express.json());
app.use("/api/v1",mailRouter);

export default app;
