import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/lib/models/User';
import { validateRegistration } from '@/lib/schemas/auth';
import { generateTokens, createAuthSuccess, createAuthError } from '@/lib/auth-utils';
import { DatabaseUtils } from '@/lib/database-utils';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate input data
    const validationResult = validateRegistration(body);
    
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

    const validatedData = validationResult.data;

    // Connect to database
    await connectToDatabase();

    // Check if user already exists
    const existingUser = await User.findByEmail(validatedData.email);
    
    if (existingUser) {
      return NextResponse.json(
        createAuthError('User with this email already exists'),
        { status: 409 }
      );
    }

    // Create new user
    const userData = {
      ...validatedData,
      emailVerificationToken: null,
      emailVerificationExpires: null
    };

    const newUser = new User(userData);
    const savedUser = await newUser.save();

    // Generate JWT tokens
    const tokens = generateTokens({
      userId: savedUser._id.toString(),
      email: savedUser.email,
      role: savedUser.role
    });

    // Get user public profile
    const userProfile = savedUser.getPublicProfile();

    // Return success response
    return NextResponse.json(
      createAuthSuccess(
        userProfile,
        tokens,
        'User registered successfully'
      ),
      { status: 201 }
    );

  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle specific MongoDB errors
    if (error instanceof Error) {
      if (error.message.includes('duplicate key')) {
        return NextResponse.json(
          createAuthError('User with this email already exists'),
          { status: 409 }
        );
      }
      
      if (error.message.includes('validation failed')) {
        return NextResponse.json(
          createAuthError('Invalid user data provided'),
          { status: 400 }
        );
      }
    }

    return NextResponse.json(
      createAuthError('Internal server error during registration'),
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