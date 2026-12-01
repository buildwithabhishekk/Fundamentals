import type { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service.js";
import { loginSchema, signupSchema } from "../schemas/auth.schema.js";
import config from "../config/config.js";
import { ERR } from "../errors/index.js";
import { AUTH_COOKIE_PATH } from "../constants/constants.js";

function setCookies(res: Response, accessToken: string, refreshToken: string) {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: config.nodeEnv === "production",
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
    path: "/",
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: config.nodeEnv === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: AUTH_COOKIE_PATH,
  });
}

function clearCookies(res: Response) {
  res.clearCookie("accessToken", {
    path: "/",
  });
  res.clearCookie("refreshToken", {
    path: AUTH_COOKIE_PATH,
  });
}

function getUserAgentAndIp(req: Request): { userAgent: string; ip: string } {
  const userAgent: string = req.headers["user-agent"] ?? "unknown";
  const ip: string = req.ip ?? "unknown";

  return { userAgent, ip };
}

export const authController = {
  async registerUser(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Validate the input
      const result = signupSchema.safeParse(req.body);
      if (!result.success) {
        throw result.error;
      }

      // 2. Call the service layer to create new user
      const user = await authService.handleRegister(result.data);

      // 3. Send response with user data
      res.status(201).json({
        message: "User created successfully",
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
        },
      });
    } catch (err: unknown) {
      next(err);
    }
  },

  async loginUser(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Validate the input
      const result = loginSchema.safeParse(req.body);
      if (!result.success) throw result.error;

      // 2. Get the user-agent and ip address of user
      const { userAgent, ip } = getUserAgentAndIp(req);

      // 3, Call service layer for login
      const { accessToken, refreshToken } = await authService.handleLogin(
        result.data,
        userAgent,
        ip,
      );

      // 4. Set both the cookies
      setCookies(res, accessToken, refreshToken);

      // 5. Send response with cookies set
      res.status(200).json({
        message: "Logged In successfully",
      });
    } catch (err) {
      next(err);
    }
  },

  async rotateTokens(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Check if token is present in browser's cookies
      const currRefreshToken: string | undefined = req.cookies?.refreshToken;
      if (!currRefreshToken) throw ERR.TOKEN_MISSING;

      // 2. Get the user-agent and ip address of user
      const { userAgent, ip } = getUserAgentAndIp(req);

      // 3, Call service layer to rotate tokens
      const { accessToken, newRefreshToken } = await authService.rotateTokens(
        currRefreshToken,
        userAgent,
        ip,
      );

      // 4. Clear stale cookies
      clearCookies(res);

      // 5. Set new cookies
      setCookies(res, accessToken, newRefreshToken);

      // 6. Send response
      res.status(200).json({
        message: "Tokens refreshed successfully",
      });
    } catch (err) {
      next(err);
    }
  },

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Check if token exist in browser cookies
      const currRefreshToken: string | undefined = req.cookies?.refreshToken;
      if (!currRefreshToken) throw ERR.TOKEN_MISSING;

      // 2. Call service layer
      await authService.logoutUser(currRefreshToken);

      // 3. Clear cookies
      clearCookies(res);

      // 4. Send response
      res.status(200).json({
        message: "Logged out successfully",
      });
    } catch (err) {
      next(err);
    }
  },

  async logoutAll(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. Check if request has the userId
      const userId = req.userId;
      if (!userId) throw ERR.UNAUTHENTICATED;

      // 2. Call the service layer
      await authService.clearAllSessions(userId);

      // 3. Clear cookies
      clearCookies(res);

      // 4. Send response
      res.status(200).json({
        message: "Logged out from all sessions successfully",
      });
    } catch (err) {
      next(err);
    }
  },
};
