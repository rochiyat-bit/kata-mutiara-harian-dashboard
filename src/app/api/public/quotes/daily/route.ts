import { NextResponse } from 'next/server';
import Quote from '@/lib/db/models/Quote';
import { Op } from 'sequelize';
import { handleApiError } from '@/lib/utils/error-handler';
import { successResponse, errorResponse } from '@/lib/utils/response';

export async function GET() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let quote = await Quote.findOne({
      where: {
        status: 'published',
        publishedAt: {
          [Op.gte]: today,
        },
      },
      order: [['publishedAt', 'DESC']],
    });

    if (!quote) {
      quote = await Quote.findOne({
        where: { status: 'published' },
        order: [['publishedAt', 'DESC']],
      });
    }

    if (!quote) {
      return errorResponse('No quote available', 404);
    }

    await quote.increment('viewCount');

    return successResponse(quote);
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;
