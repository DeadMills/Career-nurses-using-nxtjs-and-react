import { NextRequest, NextResponse } from 'next/server';
import { extractTokenFromHeader, validateAndExtractUser, hasRole, UserRole } from '../auth-utils';
import { connectToDatabase } from '../mongodb';
import User from '../models/User';

// Middleware result interface
export interface AuthMiddlewareResult {
  success: boolean;
  user?: any;
  error?: string;
  statusCode?: number;
}

// Authentication middleware function
export async function authenticateUser(request: NextRequest): Promise<AuthMiddlewareResult> {
  try {
    // Extract token from Authorization header
    const authHeader = request.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      return {
        success: false,
        error: 'No authentication token provided',
        statusCode: 401
      };
    }

    // Validate token and extract user info
    const tokenPayload = validateAndExtractUser(token);
    
    if (!tokenPayload) {
      return {
        success: false,
        error: 'Invalid or expired token',
        statusCode: 401
      };
    }

    // Connect to database
    await connectToDatabase();

    // Get user from database to ensure they still exist and are active
    const user = await User.findById(tokenPayload.userId);
    
    if (!user) {
      return {
        success: false,
        error: 'User not found',
        statusCode: 401
      };
    }

    if (!user.isActive) {
      return {
        success: false,
        error: 'Account is deactivated',
        statusCode: 403
      };
    }

    return {
      success: true,
      user: user.getPublicProfile()
    };

  } catch (error) {
    console.error('Authentication middleware error:', error);
    return {
      success: false,
      error: 'Authentication failed',
      statusCode: 500
    };
  }
}

// Role-based authorization middleware
export async function authorizeUser(
  request: NextRequest, 
  allowedRoles: UserRole | UserRole[]
): Promise<AuthMiddlewareResult> {
  // First authenticate the user
  const authResult = await authenticateUser(request);
  
  if (!authResult.success) {
    return authResult;
  }

  // Check if user has required role
  const userRole = authResult.user?.role;
  
  if (!userRole || !hasRole(userRole, allowedRoles)) {
    return {
      success: false,
      error: 'Insufficient permissions',
      statusCode: 403
    };
  }

  return authResult;
}

// Admin-only authorization middleware
export async function authorizeAdmin(request: NextRequest): Promise<AuthMiddlewareResult> {
  return authorizeUser(request, 'admin');
}

// Nurse-only authorization middleware
export async function authorizeNurse(request: NextRequest): Promise<AuthMiddlewareResult> {
  return authorizeUser(request, 'nurse');
}

// Employer-only authorization middleware
export async function authorizeEmployer(request: NextRequest): Promise<AuthMiddlewareResult> {
  return authorizeUser(request, 'employer');
}

// Nurse or Employer authorization middleware
export async function authorizeNurseOrEmployer(request: NextRequest): Promise<AuthMiddlewareResult> {
  return authorizeUser(request, ['nurse', 'employer']);
}

// Optional authentication (doesn't fail if no token)
export async function optionalAuth(request: NextRequest): Promise<AuthMiddlewareResult> {
  try {
    const authHeader = request.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      return { success: true, user: null };
    }

    return await authenticateUser(request);
  } catch (error) {
    console.error('Optional authentication error:', error);
    return { success: true, user: null };
  }
}

// Create authentication error response
export function createAuthErrorResponse(error: string, statusCode: number = 401) {
  return NextResponse.json(
    {
      success: false,
      error,
      message: `Authentication error: ${error}`
    },
    { status: statusCode }
  );
}

// Higher-order function to wrap API routes with authentication
export function withAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>,
  allowedRoles?: UserRole | UserRole[]
) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const authResult = allowedRoles 
      ? await authorizeUser(request, allowedRoles)
      : await authenticateUser(request);

    if (!authResult.success) {
      return createAuthErrorResponse(
        authResult.error || 'Authentication failed',
        authResult.statusCode || 401
      );
    }

    return handler(request, authResult.user);
  };
}

// Higher-order function for admin-only routes
export function withAdminAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  return withAuth(handler, 'admin');
}

// Higher-order function for nurse-only routes
export function withNurseAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  return withAuth(handler, 'nurse');
}

// Higher-order function for employer-only routes
export function withEmployerAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  return withAuth(handler, 'employer');
}

// Higher-order function for nurse or employer routes
export function withNurseOrEmployerAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  return withAuth(handler, ['nurse', 'employer']);
}