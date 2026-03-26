import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/lib/models/User';
import { validateLogin } from '@/lib/schemas/auth';
import { generateTokens, createAuthSuccess, createAuthError } from '@/lib/auth-utils';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate input data
    const validationResult = validateLogin(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: validationResult.error.errors,
          message: 'Please check your input data'
        },
        { status: 400 }
      );
    }

    const { email, password } = validationResult.data;

    // Connect to database
    await connectToDatabase();

    // Find user by email (include password for comparison)
    const user = await User.findByEmail(email).select('+password');
    
    if (!user) {
      return NextResponse.json(
        createAuthError('Invalid email or password'),
        { status: 401 }
      );
    }

    // Check if user is active
    if (!user.isActive) {
      return NextResponse.json(
        createAuthError('Account is deactivated. Please contact support.'),
        { status: 403 }
      );
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      return NextResponse.json(
        createAuthError('Invalid email or password'),
        { status: 401 }
      );
    }

    // Update last login time
    user.lastLoginAt = new Date();
    await user.save();

    // Generate JWT tokens
    const tokens = generateTokens({
      userId: user._id.toString(),
      email: user.email,
      role: user.role
    });

    // Get user public profile
    const userProfile = user.getPublicProfile();

    // Return success response
    return NextResponse.json(
      createAuthSuccess(
        userProfile,
        tokens,
        'Login successful'
      ),
      { status: 200 }
    );

  } catch (error) {
    console.error('Login error:', error);
    
    return NextResponse.json(
      createAuthError('Internal server error during login'),
      { status: 500 }
    );
  }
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