# Authentication System Documentation

## Overview

This authentication system provides a complete user authentication and authorization solution for the Career Nurses application with role-based access control.

## Features

- ✅ User registration with role-based validation (nurse, employer, admin)
- ✅ Secure password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Role-based authorization middleware
- ✅ Input validation with Zod schemas
- ✅ TypeScript support with comprehensive types
- ✅ MongoDB integration with Mongoose

## User Roles

### Nurse
- Can view and apply for jobs
- Can manage their profile and nursing credentials
- Can upload documents and certifications

### Employer
- Can post job listings
- Can manage company information
- Can view and manage applications

### Admin
- Full system access
- Can manage users and content
- Can view system analytics

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register a new user with role-based validation.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "nurse",
  "nursingLicense": "RN123456",
  "specializations": ["ICU", "Emergency"],
  "experience": 5
}
```

**Response:**
```json
{
  "success": true,
  "user": { ... },
  "tokens": {
    "accessToken": "jwt_token_here",
    "refreshToken": "refresh_token_here",
    "expiresIn": 604800
  },
  "message": "User registered successfully"
}
```

#### POST /api/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "success": true,
  "user": { ... },
  "tokens": {
    "accessToken": "jwt_token_here",
    "refreshToken": "refresh_token_here",
    "expiresIn": 604800
  },
  "message": "Login successful"
}
```

#### GET /api/auth/me
Get current user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "User profile retrieved successfully"
}
```

#### POST /api/auth/logout
Logout user (client-side token removal).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

## Usage Examples

### Protecting API Routes

```typescript
// app/api/protected/route.ts
import { withAuth } from '@/lib/middleware/auth';

export const GET = withAuth(async (request, user) => {
  return Response.json({
    success: true,
    data: { message: 'Protected route accessed', user }
  });
});
```

### Role-Based Protection

```typescript
// app/api/admin/route.ts
import { withAdminAuth } from '@/lib/middleware/auth';

export const GET = withAdminAuth(async (request, user) => {
  return Response.json({
    success: true,
    data: { message: 'Admin only route', user }
  });
});
```

### Nurse-Only Routes

```typescript
// app/api/nurse/route.ts
import { withNurseAuth } from '@/lib/middleware/auth';

export const GET = withNurseAuth(async (request, user) => {
  return Response.json({
    success: true,
    data: { message: 'Nurse only route', user }
  });
});
```

### Employer-Only Routes

```typescript
// app/api/employer/route.ts
import { withEmployerAuth } from '@/lib/middleware/auth';

export const GET = withEmployerAuth(async (request, user) => {
  return Response.json({
    success: true,
    data: { message: 'Employer only route', user }
  });
});
```

### Multiple Role Access

```typescript
// app/api/nurse-or-employer/route.ts
import { withNurseOrEmployerAuth } from '@/lib/middleware/auth';

export const GET = withNurseOrEmployerAuth(async (request, user) => {
  return Response.json({
    success: true,
    data: { message: 'Nurse or Employer route', user }
  });
});
```

## Frontend Integration

### Registration

```typescript
const registerUser = async (userData) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  
  const result = await response.json();
  
  if (result.success) {
    localStorage.setItem('accessToken', result.tokens.accessToken);
    localStorage.setItem('refreshToken', result.tokens.refreshToken);
  }
  
  return result;
};
```

### Login

```typescript
const loginUser = async (credentials) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  
  const result = await response.json();
  
  if (result.success) {
    localStorage.setItem('accessToken', result.tokens.accessToken);
    localStorage.setItem('refreshToken', result.tokens.refreshToken);
  }
  
  return result;
};
```

### Authenticated Requests

```typescript
const makeAuthenticatedRequest = async (url) => {
  const token = localStorage.getItem('accessToken');
  
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  
  return response.json();
};
```

## Environment Variables

Add these to your `.env.local` file:

```env
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/career-nurses
```

## Security Features

- **Password Hashing**: Uses bcrypt with salt rounds of 12
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: Comprehensive Zod schema validation
- **Role-Based Access**: Granular permission system
- **Token Expiration**: Configurable token lifetimes
- **Password Requirements**: Strong password validation
- **Email Validation**: Proper email format validation

## Error Handling

The system provides comprehensive error handling with standardized responses:

```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed error description",
  "details": [] // Validation errors if applicable
}
```

## TypeScript Support

Full TypeScript support with comprehensive type definitions:

- `IUser` - User interface
- `UserRole` - Role type union
- `JWTPayload` - JWT token payload
- `AuthResult` - Authentication result
- `DatabaseResult<T>` - Database operation result

## File Structure

```
lib/
├── models/
│   └── User.ts              # User model with Mongoose schema
├── schemas/
│   └── auth.ts              # Zod validation schemas
├── middleware/
│   └── auth.ts              # Authentication middleware
├── auth-utils.ts            # Authentication utility functions
├── auth-examples.ts         # Usage examples
└── auth-documentation.md     # This documentation

app/api/auth/
├── register/route.ts        # User registration endpoint
├── login/route.ts          # User login endpoint
├── me/route.ts             # Get current user endpoint
└── logout/route.ts         # User logout endpoint
```

## Next Steps

1. Set up environment variables
2. Test the authentication endpoints
3. Implement frontend authentication forms
4. Add password reset functionality
5. Implement email verification
6. Add refresh token rotation
7. Set up rate limiting for auth endpoints