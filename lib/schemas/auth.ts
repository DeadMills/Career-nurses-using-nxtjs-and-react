import { z } from 'zod';
import { UserRole } from '../models/User';

// Base user registration schema
const baseUserSchema = z.object({
  firstName: z.string()
    .min(1, 'First name is required')
    .max(50, 'First name cannot exceed 50 characters')
    .trim(),
  lastName: z.string()
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim(),
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase()
    .trim(),
  password: z.string()
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),
  phoneNumber: z.string()
    .regex(/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number')
    .optional()
    .or(z.literal('')),
  dateOfBirth: z.string()
    .datetime()
    .optional()
    .or(z.literal('')),
  address: z.object({
    street: z.string().trim().optional(),
    city: z.string().trim().optional(),
    state: z.string().trim().optional(),
    zipCode: z.string().trim().optional(),
    country: z.string().trim().default('US')
  }).optional()
});

// Nurse-specific registration schema
const nurseRegistrationSchema = baseUserSchema.extend({
  role: z.literal('nurse'),
  nursingLicense: z.string()
    .min(1, 'Nursing license is required for nurses')
    .trim(),
  specializations: z.array(z.string().trim())
    .min(1, 'At least one specialization is required')
    .max(10, 'Cannot have more than 10 specializations'),
  experience: z.number()
    .int('Experience must be a whole number')
    .min(0, 'Experience cannot be negative')
    .max(50, 'Experience cannot exceed 50 years')
    .optional()
});

// Employer-specific registration schema
const employerRegistrationSchema = baseUserSchema.extend({
  role: z.literal('employer'),
  companyName: z.string()
    .min(1, 'Company name is required for employers')
    .max(100, 'Company name cannot exceed 100 characters')
    .trim(),
  companySize: z.enum(['startup', 'small', 'medium', 'large', 'enterprise'], {
    errorMap: () => ({ message: 'Please select a valid company size' })
  }),
  industry: z.string()
    .min(1, 'Industry is required for employers')
    .max(100, 'Industry cannot exceed 100 characters')
    .trim()
});

// Admin registration schema (simplified)
const adminRegistrationSchema = baseUserSchema.extend({
  role: z.literal('admin')
});

// Union schema for all registration types
export const registrationSchema = z.discriminatedUnion('role', [
  nurseRegistrationSchema,
  employerRegistrationSchema,
  adminRegistrationSchema
]);

// Login schema
export const loginSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase()
    .trim(),
  password: z.string()
    .min(1, 'Password is required')
});

// Password reset request schema
export const passwordResetRequestSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase()
    .trim()
});

// Password reset schema
export const passwordResetSchema = z.object({
  token: z.string()
    .min(1, 'Reset token is required'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
});

// Email verification schema
export const emailVerificationSchema = z.object({
  token: z.string()
    .min(1, 'Verification token is required')
});

// Profile update schema
export const profileUpdateSchema = z.object({
  firstName: z.string()
    .min(1, 'First name is required')
    .max(50, 'First name cannot exceed 50 characters')
    .trim()
    .optional(),
  lastName: z.string()
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim()
    .optional(),
  phoneNumber: z.string()
    .regex(/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number')
    .optional()
    .or(z.literal('')),
  dateOfBirth: z.string()
    .datetime()
    .optional()
    .or(z.literal('')),
  address: z.object({
    street: z.string().trim().optional(),
    city: z.string().trim().optional(),
    state: z.string().trim().optional(),
    zipCode: z.string().trim().optional(),
    country: z.string().trim().default('US')
  }).optional(),
  // Nurse-specific fields
  nursingLicense: z.string().trim().optional(),
  specializations: z.array(z.string().trim())
    .max(10, 'Cannot have more than 10 specializations')
    .optional(),
  experience: z.number()
    .int('Experience must be a whole number')
    .min(0, 'Experience cannot be negative')
    .max(50, 'Experience cannot exceed 50 years')
    .optional(),
  // Employer-specific fields
  companyName: z.string()
    .max(100, 'Company name cannot exceed 100 characters')
    .trim()
    .optional(),
  companySize: z.enum(['startup', 'small', 'medium', 'large', 'enterprise'])
    .optional(),
  industry: z.string()
    .max(100, 'Industry cannot exceed 100 characters')
    .trim()
    .optional()
});

// Change password schema
export const changePasswordSchema = z.object({
  currentPassword: z.string()
    .min(1, 'Current password is required'),
  newPassword: z.string()
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
});

// Type exports for TypeScript
export type RegistrationData = z.infer<typeof registrationSchema>;
export type LoginData = z.infer<typeof loginSchema>;
export type PasswordResetRequestData = z.infer<typeof passwordResetRequestSchema>;
export type PasswordResetData = z.infer<typeof passwordResetSchema>;
export type EmailVerificationData = z.infer<typeof emailVerificationSchema>;
export type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;
export type ChangePasswordData = z.infer<typeof changePasswordSchema>;

// Validation helper functions
export const validateRegistration = (data: unknown) => registrationSchema.safeParse(data);
export const validateLogin = (data: unknown) => loginSchema.safeParse(data);
export const validatePasswordResetRequest = (data: unknown) => passwordResetRequestSchema.safeParse(data);
export const validatePasswordReset = (data: unknown) => passwordResetSchema.safeParse(data);
export const validateEmailVerification = (data: unknown) => emailVerificationSchema.safeParse(data);
export const validateProfileUpdate = (data: unknown) => profileUpdateSchema.safeParse(data);
export const validateChangePassword = (data: unknown) => changePasswordSchema.safeParse(data);