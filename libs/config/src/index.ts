import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const EnvSchema = z.object({
  PORT: z.string().default('4000'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  NEXT_PUBLIC_API_URL: z.string().optional(),
  JWT_SECRET: z.string().default('super_secret_key'),
  NODE_ENV: z.string().default('development'),
});

export const env = EnvSchema.parse({
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  NODE_ENV: process.env.NODE_ENV,
});

export const CONFIG = {
  PORT: Number(env.PORT),
  DATABASE_URL: env.DATABASE_URL,
  NEXT_PUBLIC_API_URL: env.NEXT_PUBLIC_API_URL,
  JWT_SECRET: env.JWT_SECRET,
  NODE_ENV: env.NODE_ENV,
};
