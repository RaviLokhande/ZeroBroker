import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(50),

  email: z.email(),

  phone: z.string().min(10).max(15),

  password: z.string().min(8).max(100),
});

export const loginSchema = z.object({
  email: z.email(),

  password: z.string().min(8),
});