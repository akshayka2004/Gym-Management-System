import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const memberSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  dateOfBirth: z.string().optional().or(z.literal('')),
});

export const membershipPlanSchema = z.object({
  name: z.string().min(1, 'Plan name is required'),
  durationDays: z.number().min(1, 'Duration must be at least 1 day'),
  price: z.number().min(0, 'Price must be non-negative'),
  description: z.string().optional().or(z.literal('')),
});

export const paymentSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
  amount: z.number().min(0, 'Amount must be non-negative'),
  paymentMethod: z.enum(['CASH', 'UPI', 'CARD'], {
    errorMap: () => ({ message: 'Invalid payment method' }),
  }),
  notes: z.string().optional().or(z.literal('')),
});

export const attendanceSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
});

export const trainerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  specialization: z.string().optional().or(z.literal('')),
});

export const ptSessionSchema = z.object({
  trainerId: z.string().uuid('Invalid trainer ID'),
  memberId: z.string().uuid('Invalid member ID'),
  sessionDate: z.string().datetime('Invalid date format'),
  notes: z.string().optional().or(z.literal('')),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type MemberInput = z.infer<typeof memberSchema>;
export type MembershipPlanInput = z.infer<typeof membershipPlanSchema>;
export type PaymentInput = z.infer<typeof paymentSchema>;
export type AttendanceInput = z.infer<typeof attendanceSchema>;
export type TrainerInput = z.infer<typeof trainerSchema>;
export type PTSessionInput = z.infer<typeof ptSessionSchema>;
