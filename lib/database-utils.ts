import { connectToDatabase } from './mongodb';
import { 
  DatabaseResult, 
  QueryOptions, 
  PaginationOptions, 
  PaginatedResult,
  BaseDocument 
} from './types';

/**
 * Generic database utility functions with proper TypeScript types
 */
export class DatabaseUtils {
  /**
   * Execute a database operation with connection handling
   * @param operation - Function that performs the database operation
   * @returns Promise<DatabaseResult<T>>
   */
  static async executeOperation<T>(
    operation: () => Promise<T>
  ): Promise<DatabaseResult<T>> {
    try {
      await connectToDatabase();
      const data = await operation();
      return {
        success: true,
        data,
        message: 'Operation completed successfully'
      };
    } catch (error) {
      console.error('Database operation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        message: 'Operation failed'
      };
    }
  }

  /**
   * Create pagination metadata
   * @param page - Current page number
   * @param limit - Items per page
   * @param total - Total number of items
   * @returns Pagination metadata
   */
  static createPaginationMeta(
    page: number, 
    limit: number, 
    total: number
  ) {
    const pages = Math.ceil(total / limit);
    return {
      page,
      limit,
      total,
      pages,
      hasNext: page < pages,
      hasPrev: page > 1
    };
  }

  /**
   * Build query options for Mongoose
   * @param options - Query options
   * @returns Mongoose query options
   */
  static buildQueryOptions(options?: QueryOptions) {
    const queryOptions: any = {};
    
    if (options?.select) {
      queryOptions.select = options.select;
    }
    
    if (options?.populate) {
      queryOptions.populate = options.populate;
    }
    
    if (options?.lean !== undefined) {
      queryOptions.lean = options.lean;
    }
    
    if (options?.sort) {
      queryOptions.sort = options.sort;
    }
    
    if (options?.limit) {
      queryOptions.limit = options.limit;
    }
    
    if (options?.skip) {
      queryOptions.skip = options.skip;
    }
    
    return queryOptions;
  }

  /**
   * Validate pagination parameters
   * @param page - Page number
   * @param limit - Items per page
   * @returns Validated pagination options
   */
  static validatePagination(page?: number, limit?: number): PaginationOptions {
    const validatedPage = Math.max(1, page || 1);
    const validatedLimit = Math.min(100, Math.max(1, limit || 10));
    
    return {
      page: validatedPage,
      limit: validatedLimit
    };
  }

  /**
   * Create a standardized error response
   * @param message - Error message
   * @param code - Error code (optional)
   * @returns DatabaseResult with error
   */
  static createErrorResult<T>(
    message: string, 
    code?: number
  ): DatabaseResult<T> {
    return {
      success: false,
      error: message,
      message: `Error ${code ? `(${code})` : ''}: ${message}`
    };
  }

  /**
   * Create a standardized success response
   * @param data - Success data
   * @param message - Success message
   * @returns DatabaseResult with success data
   */
  static createSuccessResult<T>(
    data: T, 
    message: string = 'Operation completed successfully'
  ): DatabaseResult<T> {
    return {
      success: true,
      data,
      message
    };
  }
}

/**
 * Database health check utility
 */
export class DatabaseHealthCheck {
  /**
   * Check database connection health
   * @returns Promise<DatabaseResult<boolean>>
   */
  static async checkHealth(): Promise<DatabaseResult<boolean>> {
    try {
      const connection = await connectToDatabase();
      
      // Ping the database
      await connection.db.admin().ping();
      
      return DatabaseUtils.createSuccessResult(
        true, 
        'Database is healthy and responsive'
      );
    } catch (error) {
      return DatabaseUtils.createErrorResult(
        `Database health check failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        500
      );
    }
  }

  /**
   * Get database statistics
   * @returns Promise<DatabaseResult<any>>
   */
  static async getStats(): Promise<DatabaseResult<any>> {
    try {
      const connection = await connectToDatabase();
      const stats = await connection.db.stats();
      
      return DatabaseUtils.createSuccessResult(
        stats,
        'Database statistics retrieved successfully'
      );
    } catch (error) {
      return DatabaseUtils.createErrorResult(
        `Failed to get database stats: ${error instanceof Error ? error.message : 'Unknown error'}`,
        500
      );
    }
  }
}