export const CATEGORIES = [
  'Motivasi',
  'Cinta',
  'Persahabatan',
  'Kehidupan',
  'Keluarga',
  'Sukses',
  'Kesabaran',
  'Kebahagiaan',
  'Kerja Keras',
  'Pendidikan',
  'Spiritual',
  'Lainnya',
] as const;

export const QUOTE_STATUS = {
  DRAFT: 'draft',
  SCHEDULED: 'scheduled',
  PUBLISHED: 'published',
} as const;

export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  EDITOR: 'editor',
} as const;

export const NOTIFICATION_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export const PLATFORM = {
  ANDROID: 'android',
  IOS: 'ios',
} as const;

export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

export const FILE_UPLOAD = {
  MAX_SIZE: parseInt(process.env.MAX_FILE_SIZE || '5242880'), // 5MB
  ALLOWED_TYPES: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp').split(','),
} as const;

export const NOTIFICATION_SETTINGS = {
  DEFAULT_TIME: '06:00:00',
  BATCH_SIZE: 500,
  DEFAULT_TITLE: 'Kata Mutiara Hari Ini',
  DEFAULT_ICON: '/images/notification-icon.png',
} as const;
