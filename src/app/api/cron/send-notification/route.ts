import { NextRequest, NextResponse } from 'next/server';
import Quote from '@/lib/db/models/Quote';
import FCMToken from '@/lib/db/models/FCMToken';
import NotificationLog from '@/lib/db/models/NotificationLog';
import { sendPushNotification } from '@/lib/firebase/admin';
import { Op } from 'sequelize';
import { handleApiError } from '@/lib/utils/error-handler';
import { successResponse } from '@/lib/utils/response';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const quotes = await Quote.findAll({
      where: {
        status: 'scheduled',
        scheduledDate: {
          [Op.gte]: today.toISOString().split('T')[0],
          [Op.lt]: tomorrow.toISOString().split('T')[0],
        },
      },
    });

    if (quotes.length === 0) {
      return successResponse({ message: 'No quotes to send' });
    }

    const tokens = await FCMToken.findAll({
      where: { isActive: true },
      attributes: ['fcmToken'],
    });

    if (tokens.length === 0) {
      return successResponse({ message: 'No active tokens' });
    }

    const results = [];

    for (const quote of quotes) {
      const log = await NotificationLog.create({
        quoteId: quote.id,
        sentAt: new Date(),
        status: 'processing',
      });

      try {
        const fcmTokens = tokens.map((t) => t.fcmToken);

        const result = await sendPushNotification({
          tokens: fcmTokens,
          title: 'Kata Mutiara Hari Ini',
          body: quote.content.substring(0, 100) + (quote.content.length > 100 ? '...' : ''),
          imageUrl: quote.imageUrl,
          data: {
            quoteId: quote.id,
            type: 'daily_quote',
          },
        });

        await quote.update({
          status: 'published',
          publishedAt: new Date(),
        });

        await log.update({
          totalSent: fcmTokens.length,
          successCount: result.success,
          failedCount: result.failed,
          status: 'completed',
        });

        if (result.invalidTokens.length > 0) {
          await FCMToken.update(
            { isActive: false },
            {
              where: {
                fcmToken: { [Op.in]: result.invalidTokens },
              },
            }
          );
        }

        results.push({
          quoteId: quote.id,
          success: result.success,
          failed: result.failed,
        });
      } catch (error) {
        console.error('Notification error:', error);
        await log.update({
          status: 'failed',
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    return successResponse({ results }, 'Notifications processed');
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;
