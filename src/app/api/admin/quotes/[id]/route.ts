import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/get-session';
import Quote from '@/lib/db/models/Quote';
import { quoteSchema } from '@/lib/utils/validation';
import { handleApiError, NotFoundError } from '@/lib/utils/error-handler';
import { successResponse, noContentResponse } from '@/lib/utils/response';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireAuth();

    const quote = await Quote.findByPk(params.id);

    if (!quote) {
      throw new NotFoundError('Quote not found');
    }

    return successResponse(quote);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireAuth();

    const quote = await Quote.findByPk(params.id);

    if (!quote) {
      throw new NotFoundError('Quote not found');
    }

    const body = await request.json();
    const validated = quoteSchema.parse(body);

    await quote.update(validated);

    return successResponse(quote, 'Quote updated successfully');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireAuth();

    const quote = await Quote.findByPk(params.id);

    if (!quote) {
      throw new NotFoundError('Quote not found');
    }

    await quote.destroy();

    return noContentResponse();
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
