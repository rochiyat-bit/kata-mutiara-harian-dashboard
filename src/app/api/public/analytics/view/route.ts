import { NextRequest, NextResponse } from 'next/server';
import Quote from '@/lib/db/models/Quote';
import { z } from 'zod';
import { handleApiError, NotFoundError } from '@/lib/utils/error-handler';
import { successResponse } from '@/lib/utils/response';

const viewSchema = z.object({
  quoteId: z.string().uuid(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { quoteId } = viewSchema.parse(body);

    const quote = await Quote.findByPk(quoteId);

    if (!quote) {
      throw new NotFoundError('Quote not found');
    }

    await quote.increment('viewCount');

    return successResponse({ viewCount: quote.viewCount + 1 });
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
