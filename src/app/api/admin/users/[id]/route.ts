import { NextRequest, NextResponse } from 'next/server';
import { requireSuperAdmin } from '@/lib/auth/get-session';
import User from '@/lib/db/models/User';
import { userSchema } from '@/lib/utils/validation';
import { handleApiError, NotFoundError } from '@/lib/utils/error-handler';
import { successResponse, noContentResponse } from '@/lib/utils/response';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireSuperAdmin();

    const user = await User.findByPk(params.id);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return successResponse(user.toJSON());
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireSuperAdmin();

    const user = await User.findByPk(params.id);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const body = await request.json();
    const validated = userSchema.parse(body);

    await user.update(validated);

    return successResponse(user.toJSON(), 'User updated successfully');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireSuperAdmin();

    const user = await User.findByPk(params.id);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    await user.destroy();

    return noContentResponse();
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
