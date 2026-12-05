import dotenv from "dotenv";

dotenv.config();

if(!process.env.PORT){
    throw new Error("PORT not present in env")
}
if(!process.env.MONGO_URI){
    throw new Error("MONGO URI is not present")
    process.exit(1)
}

const config ={
    PORT : process.env.PORT,
    MONGO_URI : process.env.MONGO_URI
}

export default config;