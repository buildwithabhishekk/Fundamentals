import * as z from "zod";

export const signupSchema = z.object({
    email: z.email("Invalid email"),
    password: z.string().min(8, "Password must be min 8 characters"),
    username: z.string().min(3, "Name must be min 3 characters")
});

export const loginSchema = z.object({
    email: z.email("Invalid email"),
    password: z.string().min(8, "Password must be min 8 characters"),
});

export type signupDto = z.infer<typeof signupSchema>;
export type loginDto = z.infer<typeof loginSchema>;