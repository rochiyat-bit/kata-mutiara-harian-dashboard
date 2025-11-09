import { NextRequest, NextResponse } from 'next/server';
import FCMToken from '@/lib/db/models/FCMToken';
import { fcmTokenSchema } from '@/lib/utils/validation';
import { handleApiError } from '@/lib/utils/error-handler';
import { successResponse } from '@/lib/utils/response';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = fcmTokenSchema.parse(body);

    const [token, created] = await FCMToken.upsert({
      ...validated,
      isActive: true,
      lastActiveAt: new Date(),
    });

    return successResponse(
      { deviceId: token.deviceId },
      created ? 'Device registered successfully' : 'Device updated successfully'
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export const dynamic = 'force-dynamic';
