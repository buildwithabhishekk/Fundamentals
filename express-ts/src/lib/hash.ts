import crypto from "crypto";
import { v4 as uuidv4 } from 'uuid';
import argon2 from "argon2";

const argon2_options = {
    type: argon2.argon2id,
    memoryCost: 65536, // 64 MiB
    timeCost: 2,              // 2 passes
    parallelism: 4,           // 4 threads
    hashLength: 32,           // 32 bytes output
    saltLength: 16,           // 16 bytes salt
} as const;

export function hash(input: string): string {
    return crypto.createHash("sha256").update(input).digest("hex");
}

export function randomSecret(): string {
    return uuidv4();
}

export async function hashPassword(password: string): Promise<string> {
    return await argon2.hash(password, argon2_options);
}

export async function verifyPassword(hashedPassword: string, password: string): Promise<boolean> {
    return await argon2.verify(hashedPassword, password);
}