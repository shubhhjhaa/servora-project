import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import config from "./config/config";
import connectDB from "./config/db";

async function startServer() {
    await connectDB();
    app.listen(config.PORT, () => {
        console.log(`Auth service is running on port ${config.PORT}`);
    });
}

void startServer();
