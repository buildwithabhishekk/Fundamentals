import { ERR } from "../errors/index.js";
import { hash, hashPassword, randomSecret, verifyPassword } from "../lib/hash.js";
import { authRepository } from "../repositories/auth.repository.js";
import type { loginDto, signupDto } from "../schemas/auth.schema.js";
import { createAccessToken, createRefreshToken, verifyToken } from "../lib/jwt.js";
import type { UserResponse } from "../types/user.types.js";
import type { JwtPayload } from "jsonwebtoken";

export const authService = {
  async handleRegister(data: signupDto): Promise<UserResponse> {

    // 1. Check if user exists
    const existingUser = await authRepository.findUserByEmail(data.email);
    if (existingUser) throw ERR.INVALID_CREDENTIALS;

    // 2. Hash the Password
    const hashedPassword = await hashPassword(data.password);

    // 3. Create the user
    const user = await authRepository.createUser(
      data.email,
      data.username,
      hashedPassword,
    );

    // 4. Return user details
    return { id: user.id, email: user.email, username: user.username };
  },

  async handleLogin(data: loginDto, userAgent: string, ip: string): Promise<{ accessToken: string, refreshToken: string }> {

    // 1. Check if user exists
    const existingUser = await authRepository.findUserByEmail(data.email);
    if (!existingUser) throw ERR.INVALID_CREDENTIALS;

    // 2. Check if password is valid
    const validPassword = await verifyPassword(existingUser.passwordHash, data.password);
    if (!validPassword)
      throw ERR.INVALID_CREDENTIALS;

    // 3. Generate refresh secret and hash it
    const refreshSecret = randomSecret();
    const refreshTokenHash = hash(refreshSecret);

    // 4. Create a new Session
    const session = await authRepository.createSession(refreshTokenHash, userAgent, ip, existingUser._id.toString());

    // 5. Generate the tokens
    const accessToken: string = createAccessToken(existingUser._id.toString(), existingUser.role);
    const refreshToken: string = createRefreshToken(session._id.toString(), refreshSecret);

    // 6. Return the tokens
    return { accessToken, refreshToken };
  },

  async rotateTokens(currRefreshToken: string, userAgent: string, ip: string): Promise<{ accessToken: string, newRefreshToken: string }> {
    
    // 1. Verify the JWT Signature + expiration
    const payload: JwtPayload = verifyToken(currRefreshToken);
    
    // 2. Hash the presented refresh secret
    const oldRefreshTokenHash: string = hash(payload.refreshSecret);

    // 3. Generate new refresh credential
    const newRefreshSecret: string = randomSecret();
    const newRefreshTokenHash: string = hash(newRefreshSecret);

    // 4. Atomically update the session
    const rotatedSession = await authRepository.updateSession(
      payload.sessionId,
      oldRefreshTokenHash,
      newRefreshTokenHash,
      userAgent,
      ip
    );

    // 5. Session / token was invalid or another request already rotated it
    if (!rotatedSession) throw ERR.UNAUTHENTICATED;

    // 6. Get the user associated with the session
    const user = await authRepository.findUserById(rotatedSession.userId.toString());
    if (!user) throw ERR.UNAUTHENTICATED;

    // 7. Issue new Tokens
    const accessToken: string = createAccessToken(user._id.toString(), user.role);
    const newRefreshToken: string = createRefreshToken(payload.sessionId, newRefreshSecret);

    return { accessToken, newRefreshToken };
  },

  async logoutUser(currRefreshToken: string) {

    // Check if token is valid
    const payload = verifyToken(currRefreshToken);
    await authRepository.revokeSessionById(payload.sessionId);
  },

  async clearAllSessions(userId: string) {
    await authRepository.revokeAllSessions(userId);
  }
};
