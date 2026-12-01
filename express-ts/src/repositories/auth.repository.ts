import { Types } from "mongoose";
import { session, user } from "../models/user.model.js";

export const authRepository = {
  async findUserByEmail(email: string) {
    return await user.findOne({ email });
  },

  async createUser(email: string, username: string, hashedPassword: string) {
    return await user.create({
      email,
      username,
      passwordHash: hashedPassword,
    });
  },

  async createSession(
    refreshTokenHash: string,
    userAgent: string,
    ip: string,
    userId: string,
  ) {
    return await session.create({
      refreshTokenHash,
      userAgent: userAgent,
      ip,
      lastSeenIp: ip,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      userId: new Types.ObjectId(userId),
    });
  },

  async getSessionById(sessionId: string) {
    return await session.findOne({
      _id: new Types.ObjectId(sessionId),
      expiresAt: { $gt: new Date() },
      revoked: false,
    });
  },

  async updateSession(
    sessionId: string,
    oldRefreshTokenHash: string,
    newRefreshTokenHash: string,
    userAgent: string,
    ip: string,
  ) {
    return await session.findOneAndUpdate(
      {
        _id: new Types.ObjectId(sessionId),
        refreshTokenHash: oldRefreshTokenHash,
        revoked: false,
        expiresAt: { $gt: new Date() },
      },
      {
        $set: {
          refreshTokenHash: newRefreshTokenHash,
          userAgent,
          ip,
          lastSeenIp: ip,
          lastSeenAt: new Date(),
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      },
      {
        new: true
      }
    );
  },

  async findUserById(userId: string) {
    return await user.findById({
      _id: new Types.ObjectId(userId)
    });
  },

  async revokeSessionById(sessionId: string) {
    await session.updateOne(
      {
        _id: new Types.ObjectId(sessionId),
        revoked: false,
      },
      { revoked: true },
    );
  },

  async revokeAllSessions(userId: string) {
    await session.updateMany(
      {
        userId: new Types.ObjectId(userId),
        revoked: false,
      },
      { revoked: true },
    );
  },
};
