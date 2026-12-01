import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/config.js";

export function createAccessToken(userId: string, role: String): string {
  return jwt.sign({ userId, role }, config.jwtSecret, {
    expiresIn: config.accessTokenExpiry,
  });
}

export function verifyToken(refreshToken: string): JwtPayload {
  return jwt.verify(refreshToken, config.jwtSecret) as JwtPayload;
}

export function createRefreshToken(sessionId: string, refreshSecret: string): string {
  return jwt.sign({ sessionId, refreshSecret }, config.jwtSecret, {
    expiresIn: config.refreshTokenExpiry,
  });
}
