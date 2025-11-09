import { NextResponse } from 'next/server';

export function successResponse<T>(data: T, message?: string, status: number = 200) {
  return NextResponse.json(
    {
      success: true,
      ...(message && { message }),
      data,
    },
    { status }
  );
}

export function errorResponse(error: string, status: number = 500, details?: any) {
  return NextResponse.json(
    {
      success: false,
      error,
      ...(details && { details }),
    },
    { status }
  );
}

export function paginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  limit: number,
  message?: string
) {
  return NextResponse.json({
    success: true,
    ...(message && { message }),
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNext: page < Math.ceil(total / limit),
      hasPrev: page > 1,
    },
  });
}

export function createdResponse<T>(data: T, message?: string) {
  return successResponse(data, message || 'Resource created successfully', 201);
}

export function noContentResponse() {
  return new NextResponse(null, { status: 204 });
}
