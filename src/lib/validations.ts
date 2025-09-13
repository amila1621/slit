import { z } from 'zod';
import { LANGUAGES, STATUSES, ROLES, CLIENT_STATUSES, PROJECT_TYPES, INQUIRY_TYPES } from '@/types/database';

// Content validation schemas
export const contentSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  typeId: z.string().min(1, 'Content type is required'),
  language: z.enum(['FI', 'EN', 'SV']),
  data: z.string().min(1, 'Content is required'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
});

// User validation schemas
export const userSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  role: z.enum(['ADMIN', 'EDITOR', 'VIEWER']).default('EDITOR'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

// Contact form validation
export const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000, 'Message too long'),
  type: z.enum(['CONSULTATION', 'GENERAL', 'SUPPORT', 'PARTNERSHIP']).default('GENERAL'),
});

// Login validation
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Client validation
export const clientSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  industry: z.enum(['RESTAURANT', 'RETAIL', 'CONSULTING', 'HEALTHCARE', 'TECHNOLOGY', 'MANUFACTURING', 'SERVICES', 'OTHER']).optional(),
  status: z.enum(['LEAD', 'PROSPECT', 'ACTIVE', 'COMPLETED', 'INACTIVE']).default('LEAD'),
  source: z.enum(['WEBSITE', 'REFERRAL', 'GOOGLE', 'SOCIAL', 'EMAIL', 'PHONE', 'EVENT']).default('WEBSITE'),
});

// Project validation
export const projectSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().optional(),
  type: z.enum(['FOUNDATION', 'GROWTH', 'LEADERSHIP', 'CUSTOM']),
  status: z.enum(['PLANNING', 'IN_PROGRESS', 'REVIEW', 'COMPLETED', 'ON_HOLD']).default('PLANNING'),
  budget: z.number().min(0).optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  clientId: z.string().min(1, 'Client is required'),
});

export type ContentFormData = z.infer<typeof contentSchema>;
export type UserFormData = z.infer<typeof userSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type ClientFormData = z.infer<typeof clientSchema>;
export type ProjectFormData = z.infer<typeof projectSchema>;