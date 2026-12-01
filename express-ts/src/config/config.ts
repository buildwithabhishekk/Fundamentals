import dotenv from "dotenv";
import type { StringValue } from "ms";

dotenv.config();

interface Config {
    port: number,
    nodeEnv: string,
    MongoDBUri: string,
    jwtSecret: string,
    accessTokenExpiry: StringValue,
    refreshTokenExpiry: StringValue
};

const config: Config = {
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    MongoDBUri: process.env.MONGODB_URI!,
    jwtSecret: process.env.JWT_SECRET!,
    accessTokenExpiry: (process.env.ACCESS_TOKEN_EXPIRY || "15m") as StringValue,
    refreshTokenExpiry: (process.env.REFRESH_TOKEN_EXPIRY || "7d") as StringValue,
}

export default config;