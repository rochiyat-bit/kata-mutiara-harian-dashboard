import { NextRequest, NextResponse } from 'next/server';
import Quote from '@/lib/db/models/Quote';
import { z } from 'zod';
import { handleApiError, NotFoundError } from '@/lib/utils/error-handler';
import { successResponse } from '@/lib/utils/response';

const shareSchema = z.object({
  quoteId: z.string().uuid(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { quoteId } = shareSchema.parse(body);

    const quote = await Quote.findByPk(quoteId);

    if (!quote) {
      throw new NotFoundError('Quote not found');
    }

    await quote.increment('shareCount');

    return successResponse({ shareCount: quote.shareCount + 1 });
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
