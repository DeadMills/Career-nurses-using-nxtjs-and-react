import mongoose, { Connection } from 'mongoose';

// MongoDB connection interface
interface MongoDBConnection {
  isConnected: boolean;
  connection: Connection | null;
}

// Global connection state
let cached: MongoDBConnection = {
  isConnected: false,
  connection: null,
};

// MongoDB connection options
const MONGODB_OPTIONS = {
  bufferCommands: false,
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  family: 4,
};

/**
 * Establishes connection to MongoDB database
 * @returns Promise<Connection> - MongoDB connection instance
 */
export async function connectToDatabase(): Promise<Connection> {
  // Return cached connection if already connected
  if (cached.connection && cached.isConnected) {
    return cached.connection;
  }

  // Check if we have a MongoDB URI
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is not defined');
  }

  try {
    // Create new connection if none exists
    if (!cached.connection) {
      cached.connection = await mongoose.createConnection(
        process.env.MONGODB_URI,
        MONGODB_OPTIONS
      );
    }

    // Wait for connection to be ready
    await cached.connection.asPromise();
    cached.isConnected = true;

    console.log('✅ Connected to MongoDB successfully');
    return cached.connection;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    cached.isConnected = false;
    cached.connection = null;
    throw error;
  }
}

/**
 * Closes the MongoDB connection
 * @returns Promise<void>
 */
export async function closeDatabaseConnection(): Promise<void> {
  if (cached.connection) {
    await cached.connection.close();
    cached.isConnected = false;
    cached.connection = null;
    console.log('🔌 MongoDB connection closed');
  }
}

/**
 * Gets the current connection status
 * @returns boolean - Connection status
 */
export function isConnected(): boolean {
  return cached.isConnected && cached.connection !== null;
}

/**
 * Gets the current connection instance
 * @returns Connection | null - Current connection or null
 */
export function getConnection(): Connection | null {
  return cached.connection;
}

// Handle process termination
process.on('SIGINT', async () => {
  await closeDatabaseConnection();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await closeDatabaseConnection();
  process.exit(0);
});