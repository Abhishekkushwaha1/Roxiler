# API Testing Guide

## 📝 Testing the APIs

This guide helps you test all API endpoints using cURL or Postman.

## 🔐 Authentication Flow

### 1. Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User Name",
    "email": "testuser@example.com",
    "password": "Password@123",
    "address": "123 Test Street, City, State 12345",
    "role": "user"
  }'
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid-here",
    "name": "Test User Name",
    "email": "testuser@example.com",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "Password@123"
  }'
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "uuid-here",
    "name": "Test User Name",
    "email": "testuser@example.com",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response:**
```json
{
  "user": {
    "id": "uuid-here",
    "name": "Test User Name",
    "email": "testuser@example.com",
    "address": "123 Test Street",
    "role": "user"
  }
}
```

## 👨‍💼 Admin Endpoints

### 1. Get Dashboard
```bash
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

**Response:**
```json
{
  "totalUsers": 5,
  "totalStores": 4,
  "totalRatings": 10,
  "storeRatings": [
    {
      "store_id": "uuid",
      "average_rating": "4.5",
      "rating_count": "2"
    }
  ]
}
```

### 2. Create User (Admin Only)
```bash
curl -X POST http://localhost:5000/api/admin/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "name": "New Admin User",
    "email": "newadmin@example.com",
    "password": "Admin@456",
    "address": "456 Admin Lane, City, State 54321",
    "role": "admin"
  }'
```

**Response:**
```json
{
  "message": "User added successfully",
  "user": {
    "id": "uuid-here",
    "name": "New Admin User",
    "email": "newadmin@example.com",
    "role": "admin"
  }
}
```

### 3. Create Store (Admin Only)
```bash
curl -X POST http://localhost:5000/api/admin/stores \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "name": "New Shopping Store",
    "address": "789 Shopping Center, Downtown, City 99999",
    "owner_id": "store-owner-uuid"
  }'
```

**Response:**
```json
{
  "message": "Store added successfully",
  "store": {
    "id": "uuid-here",
    "name": "New Shopping Store",
    "address": "789 Shopping Center, Downtown, City 99999",
    "owner_id": "store-owner-uuid"
  }
}
```

### 4. Get All Users (with filters)
```bash
# Get all users
curl -X GET "http://localhost:5000/api/admin/users" \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Search users by name/email
curl -X GET "http://localhost:5000/api/admin/users?search=john" \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Filter by role
curl -X GET "http://localhost:5000/api/admin/users?role=store_owner" \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Combined search and filter
curl -X GET "http://localhost:5000/api/admin/users?search=john&role=user" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

**Response:**
```json
{
  "users": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "address": "123 Main St",
      "role": "user"
    }
  ]
}
```

### 5. Get All Stores
```bash
curl -X GET "http://localhost:5000/api/admin/stores" \
  -H "Authorization: Bearer ADMIN_TOKEN"

# With search
curl -X GET "http://localhost:5000/api/admin/stores?search=coffee" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### 6. Get All Ratings
```bash
curl -X GET "http://localhost:5000/api/admin/ratings" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

## 👤 User Endpoints

### 1. Get All Stores
```bash
curl -X GET "http://localhost:5000/api/user/stores" \
  -H "Authorization: Bearer USER_TOKEN"

# With search
curl -X GET "http://localhost:5000/api/user/stores?search=coffee&sortBy=name" \
  -H "Authorization: Bearer USER_TOKEN"
```

**Response:**
```json
{
  "stores": [
    {
      "id": "uuid",
      "name": "Coffee House",
      "address": "123 Main St",
      "owner": {
        "id": "uuid",
        "name": "Store Owner"
      },
      "avgRating": "4.5",
      "totalRatings": 2
    }
  ]
}
```

### 2. Get Store Details
```bash
curl -X GET "http://localhost:5000/api/user/stores/store-uuid" \
  -H "Authorization: Bearer USER_TOKEN"
```

**Response:**
```json
{
  "store": {
    "id": "uuid",
    "name": "Coffee House",
    "address": "123 Main St",
    "owner": {
      "id": "uuid",
      "name": "Owner Name"
    }
  },
  "ratings": [
    {
      "id": "uuid",
      "rating": 5,
      "review": "Great place!",
      "user": {
        "id": "uuid",
        "name": "User Name"
      }
    }
  ],
  "avgRating": "4.5",
  "userRating": null
}
```

### 3. Submit Rating
```bash
curl -X POST http://localhost:5000/api/user/ratings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "store_id": "store-uuid",
    "rating": 5,
    "review": "Excellent service and great coffee!"
  }'
```

**Response:**
```json
{
  "message": "Rating submitted successfully",
  "rating": {
    "id": "uuid",
    "user_id": "user-uuid",
    "store_id": "store-uuid",
    "rating": 5,
    "review": "Excellent service and great coffee!"
  }
}
```

### 4. Update Rating
```bash
# Same endpoint as submit, but with existing user+store combination
curl -X POST http://localhost:5000/api/user/ratings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "store_id": "store-uuid",
    "rating": 4,
    "review": "Updated review text"
  }'
```

## 🏪 Store Owner Endpoints

### 1. Get My Stores
```bash
curl -X GET http://localhost:5000/api/store-owner/stores \
  -H "Authorization: Bearer STORE_OWNER_TOKEN"
```

**Response:**
```json
{
  "stores": [
    {
      "id": "uuid",
      "name": "My Store",
      "address": "789 Store Lane",
      "avgRating": "4.2",
      "totalRatings": 5,
      "ratings": [
        {
          "id": "uuid",
          "rating": 5,
          "review": "Great store!",
          "user": {
            "id": "uuid",
            "name": "Customer Name",
            "email": "customer@example.com"
          }
        }
      ]
    }
  ]
}
```

### 2. Get Store Ratings
```bash
curl -X GET "http://localhost:5000/api/store-owner/stores/store-uuid/ratings" \
  -H "Authorization: Bearer STORE_OWNER_TOKEN"
```

**Response:**
```json
{
  "store": {
    "id": "uuid",
    "name": "My Store",
    "address": "789 Store Lane"
  },
  "ratings": [
    {
      "id": "uuid",
      "rating": 4,
      "review": "Good service",
      "user": {
        "id": "uuid",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
  ],
  "avgRating": "4.5",
  "totalRatings": 3
}
```

## 🧪 Testing Tips

### Using Postman
1. Import collection (if available)
2. Set variables:
   - `base_url`: http://localhost:5000
   - `token`: Your JWT token from login
3. Use pre-request scripts to automatically add Authorization header

### Using cURL
1. Save token from login response
2. Use `Bearer YOUR_TOKEN` in Authorization header
3. For multiple requests, store token in variable:
   ```bash
   TOKEN=$(curl ... | jq -r '.token')
   curl ... -H "Authorization: Bearer $TOKEN"
   ```

## ❌ Error Responses

### 400 - Bad Request (Validation Error)
```json
{
  "message": "Name must be 20-60 characters"
}
```

### 401 - Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 403 - Forbidden (Authorization Error)
```json
{
  "message": "Access denied"
}
```

### 404 - Not Found
```json
{
  "message": "Store not found"
}
```

### 409 - Conflict
```json
{
  "message": "Email already exists"
}
```

### 500 - Server Error
```json
{
  "message": "Failed to process request"
}
```

## 📋 Test Scenarios

### Scenario 1: Complete User Journey
1. Register as new user
2. Login to get token
3. Browse stores
4. Get store details
5. Submit rating
6. Update rating
7. Logout

### Scenario 2: Admin Management
1. Login as admin
2. View dashboard
3. Create new store owner
4. Create new store
5. View all users
6. Filter users by role
7. View all ratings

### Scenario 3: Store Owner Operations
1. Login as store owner
2. View own stores
3. Check store ratings
4. Monitor average ratings
5. See customer feedback

## 🔍 Response Headers

All responses include:
```
Content-Type: application/json
X-Powered-By: Express
```

## ⏱️ Performance Notes

- Average response time: < 200ms
- Database operations cached where applicable
- Connection pooling: 10 connections
- Request timeout: 30 seconds

## 📖 Validation Examples

### Valid Password
```
Password@123  ✅ 8 chars, 1 uppercase, 1 special
MyPass123!    ✅ 8 chars, 1 uppercase, 1 special
Test@5678     ✅ 8 chars, 1 uppercase, 1 special
```

### Invalid Password
```
password123   ❌ No uppercase or special char
Password      ❌ No number or special char
Pass@12       ✅ Valid format
Pass@123456789012 ❌ 17 characters (max 16)
```

### Valid Email
```
user@example.com        ✅
john.doe@company.co.uk  ✅
test+tag@gmail.com      ✅
```

### Valid Name
```
Alexander Johnson       ✅ 20 characters
A Very Long Store Name Here ✅ 30 characters
Short Name              ❌ Less than 20 characters
```

## 🚀 Quick Test Script

```bash
#!/bin/bash

# Register user
RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User Name",
    "email": "test'$(date +%s)'@example.com",
    "password": "Password@123",
    "address": "123 Test Street",
    "role": "user"
  }')

TOKEN=$(echo $RESPONSE | jq -r '.token')
echo "Token: $TOKEN"

# Get current user
curl -s -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN" | jq .

# Browse stores
curl -s -X GET http://localhost:5000/api/user/stores \
  -H "Authorization: Bearer $TOKEN" | jq .
```

Save as `test.sh` and run with `bash test.sh`

---

For more details, check the README.md and ARCHITECTURE.md files.
