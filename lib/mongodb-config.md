# MongoDB Configuration

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/career-nurses

# For MongoDB Atlas (cloud), use this format instead:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-nurses?retryWrites=true&w=majority

# For local MongoDB with authentication:
# MONGODB_URI=mongodb://username:password@localhost:27017/career-nurses

# Database name (optional, can be included in URI)
DB_NAME=career-nurses
```

## Connection Options

The MongoDB connection includes the following optimized settings:

- `bufferCommands: false` - Disable mongoose buffering
- `maxPoolSize: 10` - Maximum number of connections in the pool
- `serverSelectionTimeoutMS: 5000` - How long to try selecting a server
- `socketTimeoutMS: 45000` - How long a send or receive on a socket can take
- `family: 4` - Force IPv4

## Usage Examples

### Basic Connection
```typescript
import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const connection = await connectToDatabase();
    // Your database operations here
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: 'Database connection failed' }, { status: 500 });
  }
}
```

### With Error Handling
```typescript
import { connectToDatabase, isConnected } from '@/lib/mongodb';

export async function POST(request: Request) {
  if (!isConnected()) {
    try {
      await connectToDatabase();
    } catch (error) {
      return Response.json({ error: 'Failed to connect to database' }, { status: 500 });
    }
  }
  
  // Your database operations here
}
```

## Health Check

You can check the database connection status:

```typescript
import { isConnected, getConnection } from '@/lib/mongodb';

if (isConnected()) {
  console.log('Database is connected');
  const connection = getConnection();
  // Use connection for operations
}
```