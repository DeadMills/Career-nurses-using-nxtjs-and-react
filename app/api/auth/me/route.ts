import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser } from '@/lib/middleware/auth';

export async function GET(request: NextRequest) {
  const authResult = await authenticateUser(request);

  if (!authResult.success) {
    return NextResponse.json(
      {
        success: false,
        error: authResult.error,
        message: 'Authentication failed'
      },
      { status: authResult.statusCode || 401 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      data: authResult.user,
      message: 'User profile retrieved successfully'
    },
    { status: 200 }
  );
}

// Handle unsupported methods
export async function POST() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}