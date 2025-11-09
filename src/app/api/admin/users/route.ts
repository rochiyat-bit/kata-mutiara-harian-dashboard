import { NextRequest, NextResponse } from 'next/server';
import { requireSuperAdmin } from '@/lib/auth/get-session';
import User from '@/lib/db/models/User';
import { userSchema } from '@/lib/utils/validation';
import { handleApiError } from '@/lib/utils/error-handler';
import { paginatedResponse, createdResponse } from '@/lib/utils/response';

export async function GET(request: NextRequest) {
  try {
    await requireSuperAdmin();

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const { count, rows } = await User.findAndCountAll({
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
    await requireSuperAdmin();

    const body = await request.json();
    const validated = userSchema.parse(body);

    const user = await User.create(validated);

    return createdResponse(user.toJSON(), 'User created successfully');
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
