/**
 * Authentication System Usage Examples
 * This file demonstrates how to use the authentication system
 */

import { withAuth, withAdminAuth, withNurseAuth, withEmployerAuth } from './middleware/auth';

// Example: Protected route that requires any authenticated user
export async function protectedRouteExample(request: Request) {
  return withAuth(async (req, user) => {
    // This function only runs if user is authenticated
    return Response.json({
      success: true,
      message: 'Access granted',
      user: user
    });
  })(request);
}

// Example: Admin-only route
export async function adminOnlyRouteExample(request: Request) {
  return withAdminAuth(async (req, user) => {
    // This function only runs if user is admin
    return Response.json({
      success: true,
      message: 'Admin access granted',
      user: user
    });
  })(request);
}

// Example: Nurse-only route
export async function nurseOnlyRouteExample(request: Request) {
  return withNurseAuth(async (req, user) => {
    // This function only runs if user is nurse
    return Response.json({
      success: true,
      message: 'Nurse access granted',
      user: user
    });
  })(request);
}

// Example: Employer-only route
export async function employerOnlyRouteExample(request: Request) {
  return withEmployerAuth(async (req, user) => {
    // This function only runs if user is employer
    return Response.json({
      success: true,
      message: 'Employer access granted',
      user: user
    });
  })(request);
}

// Example: API route structure
/*
// app/api/protected/route.ts
import { withAuth } from '@/lib/middleware/auth';

export const GET = withAuth(async (request, user) => {
  return Response.json({
    success: true,
    data: { message: 'This is a protected route', user }
  });
});
*/

// Example: Frontend usage
export const FRONTEND_USAGE_EXAMPLES = `
// 1. Register a new user
const registerUser = async (userData) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  
  const result = await response.json();
  
  if (result.success) {
    // Store tokens in localStorage or secure storage
    localStorage.setItem('accessToken', result.tokens.accessToken);
    localStorage.setItem('refreshToken', result.tokens.refreshToken);
  }
  
  return result;
};

// 2. Login user
const loginUser = async (credentials) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });
  
  const result = await response.json();
  
  if (result.success) {
    // Store tokens
    localStorage.setItem('accessToken', result.tokens.accessToken);
    localStorage.setItem('refreshToken', result.tokens.refreshToken);
  }
  
  return result;
};

// 3. Make authenticated requests
const makeAuthenticatedRequest = async (url) => {
  const token = localStorage.getItem('accessToken');
  
  const response = await fetch(url, {
    headers: {
      'Authorization': \`Bearer \${token}\`,
      'Content-Type': 'application/json',
    },
  });
  
  return response.json();
};

// 4. Get current user
const getCurrentUser = async () => {
  return makeAuthenticatedRequest('/api/auth/me');
};

// 5. Logout
const logoutUser = async () => {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${localStorage.getItem('accessToken')}\`,
    },
  });
  
  // Clear tokens from storage
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  
  return response.json();
};
`;

// Environment setup reminder
export const ENVIRONMENT_SETUP = `
To use the authentication system, add these environment variables to your .env.local file:

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# MongoDB Configuration (if not already set)
MONGODB_URI=mongodb://localhost:27017/career-nurses
`;