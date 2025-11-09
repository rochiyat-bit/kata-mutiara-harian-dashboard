import { NextRequest, NextResponse } from 'next/server';
import FCMToken from '@/lib/db/models/FCMToken';
import { z } from 'zod';
import { handleApiError, NotFoundError } from '@/lib/utils/error-handler';
import { successResponse } from '@/lib/utils/response';

const unregisterSchema = z.object({
  deviceId: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { deviceId } = unregisterSchema.parse(body);

    const token = await FCMToken.findOne({ where: { deviceId } });

    if (!token) {
      throw new NotFoundError('Device not found');
    }

    await token.update({ isActive: false });

    return successResponse(null, 'Device unregistered successfully');
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
