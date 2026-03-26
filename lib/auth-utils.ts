import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { UserRole, IUser } from './models/User';
import { DatabaseResult } from './types';

// JWT payload interface
export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

// Token response interface
export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Auth result interface
export interface AuthResult {
  success: boolean;
  user?: Partial<IUser>;
  tokens?: TokenResponse;
  error?: string;
  message?: string;
}

// JWT configuration
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '30d';

/**
 * Generate JWT access token
 * @param payload - JWT payload data
 * @returns JWT token string
 */
export function generateAccessToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
    issuer: 'career-nurses',
    audience: 'career-nurses-users'
  });
}

/**
 * Generate JWT refresh token
 * @param payload - JWT payload data
 * @returns JWT refresh token string
 */
export function generateRefreshToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_REFRESH_EXPIRES_IN,
    issuer: 'career-nurses',
    audience: 'career-nurses-users'
  });
}

/**
 * Generate both access and refresh tokens
 * @param payload - JWT payload data
 * @returns Token response with both tokens
 */
export function generateTokens(payload: Omit<JWTPayload, 'iat' | 'exp'>): TokenResponse {
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);
  
  // Calculate expiration time in seconds
  const expiresIn = jwt.decode(accessToken) as JWTPayload;
  
  return {
    accessToken,
    refreshToken,
    expiresIn: expiresIn.exp! - Math.floor(Date.now() / 1000)
  };
}

/**
 * Verify JWT token
 * @param token - JWT token to verify
 * @returns Decoded JWT payload or null if invalid
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      issuer: 'career-nurses',
      audience: 'career-nurses-users'
    }) as JWTPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

/**
 * Generate random token for password reset or email verification
 * @param length - Token length (default: 32)
 * @returns Random token string
 */
export function generateRandomToken(length: number = 32): string {
  return crypto.randomBytes(length).toString('hex');
}

/**
 * Generate password reset token
 * @returns Object with token and expiration
 */
export function generatePasswordResetToken() {
  const token = generateRandomToken(32);
  const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now
  
  return {
    token,
    expires
  };
}

/**
 * Generate email verification token
 * @returns Object with token and expiration
 */
export function generateEmailVerificationToken() {
  const token = generateRandomToken(32);
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
  
  return {
    token,
    expires
  };
}

/**
 * Create success auth result
 * @param user - User data
 * @param tokens - Token response
 * @param message - Success message
 * @returns Auth result
 */
export function createAuthSuccess(
  user: Partial<IUser>, 
  tokens: TokenResponse, 
  message: string = 'Authentication successful'
): AuthResult {
  return {
    success: true,
    user,
    tokens,
    message
  };
}

/**
 * Create error auth result
 * @param error - Error message
 * @param message - Additional message
 * @returns Auth result
 */
export function createAuthError(
  error: string, 
  message: string = 'Authentication failed'
): AuthResult {
  return {
    success: false,
    error,
    message
  };
}

/**
 * Extract token from Authorization header
 * @param authHeader - Authorization header value
 * @returns Token string or null
 */
export function extractTokenFromHeader(authHeader: string | null): string | null {
  if (!authHeader) return null;
  
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return null;
  
  return parts[1];
}

/**
 * Check if user has required role
 * @param userRole - User's role
 * @param requiredRole - Required role
 * @returns Boolean indicating if user has required role
 */
export function hasRole(userRole: UserRole, requiredRole: UserRole | UserRole[]): boolean {
  if (Array.isArray(requiredRole)) {
    return requiredRole.includes(userRole);
  }
  return userRole === requiredRole;
}

/**
 * Check if user has admin privileges
 * @param userRole - User's role
 * @returns Boolean indicating if user is admin
 */
export function isAdmin(userRole: UserRole): boolean {
  return userRole === 'admin';
}

/**
 * Check if user has nurse privileges
 * @param userRole - User's role
 * @returns Boolean indicating if user is nurse
 */
export function isNurse(userRole: UserRole): boolean {
  return userRole === 'nurse';
}

/**
 * Check if user has employer privileges
 * @param userRole - User's role
 * @returns Boolean indicating if user is employer
 */
export function isEmployer(userRole: UserRole): boolean {
  return userRole === 'employer';
}

/**
 * Create standardized error response
 * @param message - Error message
 * @param statusCode - HTTP status code
 * @returns Standardized error response
 */
export function createErrorResponse(message: string, statusCode: number = 400) {
  return {
    success: false,
    error: message,
    message: `Error ${statusCode}: ${message}`
  };
}

/**
 * Create standardized success response
 * @param data - Success data
 * @param message - Success message
 * @returns Standardized success response
 */
export function createSuccessResponse<T>(data: T, message: string = 'Operation successful') {
  return {
    success: true,
    data,
    message
  };
}

/**
 * Validate JWT token and extract user info
 * @param token - JWT token
 * @returns User info from token or null if invalid
 */
export function validateAndExtractUser(token: string): JWTPayload | null {
  const decoded = verifyToken(token);
  
  if (!decoded || !decoded.userId || !decoded.email || !decoded.role) {
    return null;
  }
  
  return decoded;
}

/**
 * Check if token is expired
 * @param token - JWT token
 * @returns Boolean indicating if token is expired
 */
export function isTokenExpired(token: string): boolean {
  try {
    const decoded = jwt.decode(token) as JWTPayload;
    if (!decoded || !decoded.exp) return true;
    
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  } catch {
    return true;
  }
}

/**
 * Get token expiration time
 * @param token - JWT token
 * @returns Expiration timestamp or null
 */
export function getTokenExpiration(token: string): number | null {
  try {
    const decoded = jwt.decode(token) as JWTPayload;
    return decoded?.exp || null;
  } catch {
    return null;
  }
}