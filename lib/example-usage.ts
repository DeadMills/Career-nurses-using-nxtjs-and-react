/**
 * Example usage of MongoDB connection and utilities
 * This file demonstrates how to use the MongoDB setup in your Next.js application
 */

import { connectToDatabase, DatabaseUtils, DatabaseHealthCheck } from './index';
import { DatabaseResult } from './types';

// Example: API route handler for health check
export async function checkDatabaseHealth(): Promise<DatabaseResult<boolean>> {
  return await DatabaseHealthCheck.checkHealth();
}

// Example: API route handler for getting database stats
export async function getDatabaseStats(): Promise<DatabaseResult<any>> {
  return await DatabaseHealthCheck.getStats();
}

// Example: Generic database operation wrapper
export async function executeDatabaseOperation<T>(
  operation: () => Promise<T>
): Promise<DatabaseResult<T>> {
  return await DatabaseUtils.executeOperation(operation);
}

// Example: Next.js API route structure
/*
// app/api/health/route.ts
import { checkDatabaseHealth } from '@/lib/example-usage';

export async function GET() {
  const result = await checkDatabaseHealth();
  
  if (result.success) {
    return Response.json(result, { status: 200 });
  } else {
    return Response.json(result, { status: 500 });
  }
}
*/

// Example: Using with Mongoose models
/*
import mongoose, { Schema } from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import { BaseDocument } from '@/lib/types';

// Define a schema
const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

// Create a model
const User = mongoose.model('User', UserSchema);

// Example usage in API route
export async function createUser(userData: any) {
  try {
    const connection = await connectToDatabase();
    const user = new User(userData);
    const savedUser = await user.save();
    
    return {
      success: true,
      data: savedUser,
      message: 'User created successfully'
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Failed to create user'
    };
  }
}
*/

// Example: Environment setup reminder
export const ENVIRONMENT_SETUP = `
To use this MongoDB setup, create a .env.local file with:

MONGODB_URI=mongodb://localhost:27017/career-nurses

For MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-nurses?retryWrites=true&w=majority
`;