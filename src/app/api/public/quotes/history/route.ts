import { NextRequest, NextResponse } from 'next/server';
import Quote from '@/lib/db/models/Quote';
import { handleApiError } from '@/lib/utils/error-handler';
import { paginatedResponse } from '@/lib/utils/response';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const { count, rows } = await Quote.findAndCountAll({
      where: { status: 'published' },
      limit,
      offset: (page - 1) * limit,
      order: [['publishedAt', 'DESC']],
    });

    return paginatedResponse(rows, count, page, limit);
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
