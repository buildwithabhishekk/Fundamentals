import * as z from "zod";

export const signupSchema = z.object({
  email: z.string("Email must be a string of characters").email("Invalid email"),
  password: z.string().min(8, "Password must be min 8 characters"),
  name: z.string().min(3, "Name must have min 3 characters"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});


// export type signupDto = z.infer<typeof signupSchema>;