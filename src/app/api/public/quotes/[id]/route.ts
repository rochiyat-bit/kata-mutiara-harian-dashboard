import { NextRequest, NextResponse } from 'next/server';
import Quote from '@/lib/db/models/Quote';
import { handleApiError, NotFoundError } from '@/lib/utils/error-handler';
import { successResponse } from '@/lib/utils/response';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const quote = await Quote.findOne({
      where: {
        id: params.id,
        status: 'published',
      },
    });

    if (!quote) {
      throw new NotFoundError('Quote not found');
    }

    await quote.increment('viewCount');

    return successResponse(quote);
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
