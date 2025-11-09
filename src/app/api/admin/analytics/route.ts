import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/get-session';
import Quote from '@/lib/db/models/Quote';
import FCMToken from '@/lib/db/models/FCMToken';
import NotificationLog from '@/lib/db/models/NotificationLog';
import Analytics from '@/lib/db/models/Analytics';
import { Op } from 'sequelize';
import { handleApiError } from '@/lib/utils/error-handler';
import { successResponse } from '@/lib/utils/response';

export async function GET(request: NextRequest) {
  try {
    await requireAuth();

    const searchParams = request.nextUrl.searchParams;
    const days = parseInt(searchParams.get('days') || '30');

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const [
      totalQuotes,
      publishedQuotes,
      scheduledQuotes,
      draftQuotes,
      activeDevices,
      totalNotifications,
      recentAnalytics,
    ] = await Promise.all([
      Quote.count(),
      Quote.count({ where: { status: 'published' } }),
      Quote.count({ where: { status: 'scheduled' } }),
      Quote.count({ where: { status: 'draft' } }),
      FCMToken.count({ where: { isActive: true } }),
      NotificationLog.sum('successCount'),
      Analytics.findAll({
        where: {
          date: {
            [Op.gte]: startDate.toISOString().split('T')[0],
          },
        },
        order: [['date', 'DESC']],
        limit: days,
      }),
    ]);

    const categoryStats = await Quote.findAll({
      attributes: [
        'category',
        [Quote.sequelize!.fn('COUNT', Quote.sequelize!.col('id')), 'count'],
      ],
      where: {
        category: { [Op.not]: null },
      },
      group: ['category'],
      raw: true,
    });

    const topQuotes = await Quote.findAll({
      where: { status: 'published' },
      order: [['viewCount', 'DESC']],
      limit: 10,
    });

    return successResponse({
      summary: {
        totalQuotes,
        publishedQuotes,
        scheduledQuotes,
        draftQuotes,
        activeDevices,
        totalNotifications: totalNotifications || 0,
      },
      categoryStats,
      topQuotes,
      dailyAnalytics: recentAnalytics,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
