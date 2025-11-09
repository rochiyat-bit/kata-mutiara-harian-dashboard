export interface User {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'admin' | 'editor';
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Quote {
  id: string;
  content: string;
  author?: string;
  category?: string;
  imageUrl?: string;
  scheduledDate?: Date;
  scheduledTime?: string;
  publishedAt?: Date;
  status: 'draft' | 'scheduled' | 'published';
  isFeatured: boolean;
  viewCount: number;
  shareCount: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FCMToken {
  id: string;
  deviceId: string;
  fcmToken: string;
  platform: 'android' | 'ios';
  appVersion?: string;
  isActive: boolean;
  lastActiveAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationLog {
  id: string;
  quoteId: string;
  sentAt: Date;
  totalSent: number;
  successCount: number;
  failedCount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Analytics {
  id: string;
  date: Date;
  totalQuotesPublished: number;
  totalUsersActive: number;
  totalNotificationsSent: number;
  totalShares: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
