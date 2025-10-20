import { z } from 'zod';

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const OrgSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  description: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  city: z.string().optional(),
  category: z.string().optional(),
});

export const EmployeeSchema = z.object({
  id: z.string().optional(),
  fullName: z.string().min(1),
  position: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  organizationId: z.string().min(1),
});
