import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

export const registerSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Password tidak cocok',
  path: ['confirmPassword'],
});

export const quoteSchema = z.object({
  content: z.string().min(10, 'Konten minimal 10 karakter').max(5000, 'Konten maksimal 5000 karakter'),
  author: z.string().optional(),
  category: z.string().optional(),
  imageUrl: z.string().url('URL gambar tidak valid').optional().or(z.literal('')),
  scheduledDate: z.string().optional(),
  scheduledTime: z.string().optional(),
  status: z.enum(['draft', 'scheduled', 'published']),
  isFeatured: z.boolean().optional(),
});

export const userSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  role: z.enum(['super_admin', 'admin', 'editor']),
  isActive: z.boolean(),
  password: z.string().min(6, 'Password minimal 6 karakter').optional(),
});

export const fcmTokenSchema = z.object({
  deviceId: z.string().min(1, 'Device ID diperlukan'),
  fcmToken: z.string().min(1, 'FCM Token diperlukan'),
  platform: z.enum(['android', 'ios']),
  appVersion: z.string().optional(),
});

export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
});

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 6;
}

export function sanitizeHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
}

export function validateFileUpload(file: File): { valid: boolean; error?: string } {
  const maxSize = parseInt(process.env.MAX_FILE_SIZE || '5242880');
  const allowedTypes = (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp').split(',');

  if (file.size > maxSize) {
    return { valid: false, error: `Ukuran file maksimal ${maxSize / 1024 / 1024}MB` };
  }

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: `Tipe file harus: ${allowedTypes.join(', ')}` };
  }

  return { valid: true };
}
