# Backend Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Create a `.env` file in the backend directory:
```
PORT=5000
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

### 3. Create MySQL Database
```bash
createdb store_rating_db
```

### 4. Start Server
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

The server will run on `http://localhost:5000`

## Database Schema

### Users Table
- id (UUID primary key)
- name (string, 20-60 chars)
- email (string, unique)
- password (string, hashed)
- address (string, max 400 chars)
- role (enum: 'admin', 'user', 'store_owner')
- created_at (timestamp)
- updated_at (timestamp)

### Stores Table
- id (UUID primary key)
- name (string, 20-60 chars)
- address (string, 1-400 chars)
- owner_id (UUID, foreign key to Users)
- created_at (timestamp)
- updated_at (timestamp)

### Ratings Table
- id (UUID primary key)
- user_id (UUID, foreign key to Users)
- store_id (UUID, foreign key to Stores)
- rating (integer, 1-5)
- review (text, optional)
- created_at (timestamp)
- updated_at (timestamp)
- Unique constraint on (user_id, store_id)

## API Response Format

### Success Response
```json
{
  "message": "Success message",
  "data": {}
}
```

### Error Response
```json
{
  "message": "Error message"
}
```

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password@123",
    "address": "123 Main Street, City, State 12345",
    "role": "user"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password@123"
  }'
```

### Admin - Get Dashboard
```bash
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Verify DATABASE_URL is correct
- Check if database exists

### JWT Token Errors
- Verify JWT_SECRET is set in .env
- Check token expiration
- Ensure token is sent in Authorization header

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

## Deployment

For production deployment:
1. Update .env with production database URL
2. Use a strong JWT_SECRET
3. Set NODE_ENV=production
4. Use environment variables for sensitive data
5. Enable HTTPS
6. Set up proper CORS policies
