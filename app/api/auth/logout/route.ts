import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser } from '@/lib/middleware/auth';

export async function POST(request: NextRequest) {
  // Authenticate user to ensure valid token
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

  // In a stateless JWT system, logout is handled client-side
  // by removing the token from storage
  // For enhanced security, you could implement a token blacklist
  
  return NextResponse.json(
    {
      success: true,
      message: 'Logout successful'
    },
    { status: 200 }
  );
}

// Handle unsupported methods
export async function GET() {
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