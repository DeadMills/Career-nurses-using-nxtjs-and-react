import { NextRequest, NextResponse } from 'next/server';
import { withAuth, withAdminAuth, withNurseAuth, withEmployerAuth, withNurseOrEmployerAuth } from '@/lib/middleware/auth';

// Test endpoint for any authenticated user
export const GET = withAuth(async (request: NextRequest, user) => {
  return NextResponse.json({
    success: true,
    message: 'Authentication successful!',
    data: {
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        name: `${user.firstName} ${user.lastName}`
      },
      timestamp: new Date().toISOString()
    }
  });
});

// Test endpoint for admin only
export const POST = withAdminAuth(async (request: NextRequest, user) => {
  return NextResponse.json({
    success: true,
    message: 'Admin access granted!',
    data: {
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        name: `${user.firstName} ${user.lastName}`
      },
      adminMessage: 'You have admin privileges',
      timestamp: new Date().toISOString()
    }
  });
});