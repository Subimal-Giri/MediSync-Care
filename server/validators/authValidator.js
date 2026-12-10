const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  phone: z.string().trim().min(7).max(20),
  userType: z.enum(['DONOR', 'RECEIVER', 'BOTH']).optional(),
});

const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

const forgotPasswordSchema = z.object({ email: z.string().trim().email().toLowerCase() });

const resetPasswordSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8),
});

module.exports = { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema };
