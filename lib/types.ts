import { Document, Types } from 'mongoose';

// Base database document interface
export interface BaseDocument extends Document {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Database operation result types
export interface DatabaseResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination interface
export interface PaginationOptions {
  page: number;
  limit: number;
  sort?: Record<string, 1 | -1>;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Query options interface
export interface QueryOptions {
  select?: string;
  populate?: string | string[];
  lean?: boolean;
  sort?: Record<string, 1 | -1>;
  limit?: number;
  skip?: number;
}

// Database operation types
export type DatabaseOperation = 'create' | 'read' | 'update' | 'delete';

// Error types for database operations
export interface DatabaseError extends Error {
  code?: number;
  keyPattern?: Record<string, any>;
  keyValue?: Record<string, any>;
  errors?: Record<string, any>;
}

// Connection status type
export type ConnectionStatus = 'connected' | 'connecting' | 'disconnected' | 'error';

// MongoDB connection configuration
export interface MongoDBConfig {
  uri: string;
  options?: {
    bufferCommands?: boolean;
    maxPoolSize?: number;
    serverSelectionTimeoutMS?: number;
    socketTimeoutMS?: number;
    family?: number;
  };
}

// Generic repository interface
export interface Repository<T extends BaseDocument> {
  create(data: Partial<T>): Promise<DatabaseResult<T>>;
  findById(id: string): Promise<DatabaseResult<T | null>>;
  findOne(filter: Record<string, any>): Promise<DatabaseResult<T | null>>;
  findMany(filter: Record<string, any>, options?: QueryOptions): Promise<DatabaseResult<T[]>>;
  findPaginated(filter: Record<string, any>, pagination: PaginationOptions): Promise<DatabaseResult<PaginatedResult<T>>>;
  updateById(id: string, data: Partial<T>): Promise<DatabaseResult<T | null>>;
  updateMany(filter: Record<string, any>, data: Partial<T>): Promise<DatabaseResult<number>>;
  deleteById(id: string): Promise<DatabaseResult<boolean>>;
  deleteMany(filter: Record<string, any>): Promise<DatabaseResult<number>>;
  count(filter: Record<string, any>): Promise<DatabaseResult<number>>;
  exists(filter: Record<string, any>): Promise<DatabaseResult<boolean>>;
}

// Transaction types
export interface TransactionOptions {
  readPreference?: 'primary' | 'secondary' | 'primaryPreferred' | 'secondaryPreferred' | 'nearest';
  writeConcern?: {
    w?: number | string;
    j?: boolean;
    wtimeout?: number;
  };
}

export interface TransactionSession {
  startTransaction(): Promise<void>;
  commitTransaction(): Promise<void>;
  abortTransaction(): Promise<void>;
  endSession(): Promise<void>;
}

// Index definition interface
export interface IndexDefinition {
  keys: Record<string, 1 | -1 | 'text' | '2d' | '2dsphere' | 'geoHaystack'>;
  options?: {
    unique?: boolean;
    sparse?: boolean;
    background?: boolean;
    name?: string;
    partialFilterExpression?: Record<string, any>;
    expireAfterSeconds?: number;
  };
}

// Aggregation pipeline types
export type AggregationStage = Record<string, any>;

export interface AggregationOptions {
  allowDiskUse?: boolean;
  cursor?: {
    batchSize?: number;
  };
  maxTimeMS?: number;
  readConcern?: {
    level: 'local' | 'available' | 'majority' | 'linearizable' | 'snapshot';
  };
  readPreference?: 'primary' | 'secondary' | 'primaryPreferred' | 'secondaryPreferred' | 'nearest';
}

// Validation error interface
export interface ValidationError {
  field: string;
  message: string;
  value: any;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Database health check interface
export interface DatabaseHealth {
  status: ConnectionStatus;
  responseTime?: number;
  lastChecked: Date;
  version?: string;
  uptime?: number;
}

// Export commonly used types
export type ObjectId = Types.ObjectId;
export type DocumentArray<T> = Types.DocumentArray<T>;
export type Subdocument = Types.Subdocument;
export type Array<T> = Types.Array<T>;