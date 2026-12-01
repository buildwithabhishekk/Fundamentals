import type { Request } from "express";
import type { Types } from "mongoose";

export interface UserResponse {
    id: string,
    email: string,
    username: string
}
