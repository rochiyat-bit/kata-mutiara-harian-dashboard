import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/get-session';
import Quote from '@/lib/db/models/Quote';
import { Op } from 'sequelize';
import { quoteSchema } from '@/lib/utils/validation';
import { handleApiError } from '@/lib/utils/error-handler';
import { paginatedResponse, createdResponse } from '@/lib/utils/response';

export async function GET(request: NextRequest) {
  try {
    await requireAuth();

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (category) {
      where.category = category;
    }

    if (search) {
      where[Op.or] = [
        { content: { [Op.iLike]: `%${search}%` } },
        { author: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { count, rows } = await Quote.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [['createdAt', 'DESC']],
    });

    return paginatedResponse(rows, count, page, limit);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAuth();

    const body = await request.json();
    const validated = quoteSchema.parse(body);

    const quote = await Quote.create({
      ...validated,
      createdBy: session.user.id,
    });

    return createdResponse(quote, 'Quote created successfully');
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
