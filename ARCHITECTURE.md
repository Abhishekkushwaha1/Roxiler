# Architecture & Technical Deep Dive

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Frontend (React.js)                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Components: Navbar, PrivateRoute, StoreCard             │   │
│  │ Pages: Home, Login, Register, Admin, User, StoreOwner   │   │
│  │ Context: AuthContext for state management               │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                            │ HTTP/REST
                            │ Axios + JWT
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Backend (Express.js)                        │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Routes: Auth, Admin, User, StoreOwner                    │   │
│  │ Middleware: JWT Authentication, Role-based Authorization │   │
│  │ Controllers: Business Logic                              │   │
│  │ Models: User, Store, Rating (Sequelize ORM)             │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                            │ SQL Queries
                            │ Connection Pool
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                  Database (MySQL)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Tables: Users, Stores, Ratings                           │   │
│  │ Indexes: Unique (user_id, store_id) on Ratings           │   │
│  │ Foreign Keys: Referential Integrity                      │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## Authentication Flow

```
User Registration/Login
        │
        ▼
   Validation
   - Email format
   - Password strength
   - Name length
        │
        ▼
  Database Check
  - Email uniqueness
  - User existence
        │
        ▼
 Password Hashing
 (bcrypt 10 rounds)
        │
        ▼
   JWT Generation
  (exp: 24 hours)
        │
        ▼
  Return Token
  + User Info
        │
        ▼
Frontend Stores Token
   in localStorage
        │
        ▼
Authorization Header
  for all requests
        │
        ▼
Backend Verifies Token
  - Signature valid
  - Not expired
  - Role authorized
```

## Data Models & Relationships

### User Model
```javascript
{
  id: UUID (PK),
  name: String (20-60),
  email: String (unique),
  password: String (hashed),
  address: String (max 400),
  role: Enum ('admin', 'user', 'store_owner'),
  createdAt: DateTime,
  updatedAt: DateTime
}

Relationships:
- hasMany: Stores (as owner)
- hasMany: Ratings (as rater)
```

### Store Model
```javascript
{
  id: UUID (PK),
  name: String (20-60),
  address: String (1-400),
  owner_id: UUID (FK to User),
  createdAt: DateTime,
  updatedAt: DateTime
}

Relationships:
- belongsTo: User (as owner)
- hasMany: Ratings
```

### Rating Model
```javascript
{
  id: UUID (PK),
  user_id: UUID (FK to User),
  store_id: UUID (FK to Store),
  rating: Integer (1-5),
  review: Text (optional),
  createdAt: DateTime,
  updatedAt: DateTime
}

Constraints:
- Unique Index: (user_id, store_id)

Relationships:
- belongsTo: User
- belongsTo: Store
```

## API Request/Response Cycle

```
Client Request
    │
    ├─ Route Matching
    ├─ Middleware Chain
    │  ├─ Authentication (if protected)
    │  ├─ Authorization (if role-based)
    │  └─ Validation
    │
    ├─ Controller Execution
    │  ├─ Business Logic
    │  ├─ Database Queries
    │  └─ Error Handling
    │
    └─ Response
       ├─ Status Code
       ├─ JSON Data
       └─ Headers (CORS, etc.)
```

## State Management Strategy

### Frontend State

**AuthContext** (Global):
- `user`: Current user object
- `token`: JWT token
- `loading`: Loading state
- `login()`: Async login function
- `register()`: Async register function
- `logout()`: Clear auth state

**Component Local State**:
- Form inputs
- Loading/error states for API calls
- UI interaction states (modals, tabs)
- Fetched data (cached)

## Error Handling

### Validation Errors
```
Field            Rule                    Status
─────────────────────────────────────────────────
Name             20-60 characters        400
Email            Valid format            400
Password         8-16, 1UP, 1SP          400
Address          Max 400 chars           400
Rating           1-5 integer             400
```

### Authentication Errors
```
Scenario                        Response
────────────────────────────────────────────
No token provided               401
Invalid token                   401
Expired token                   401
Invalid credentials             401
```

### Authorization Errors
```
Scenario                        Response
────────────────────────────────────────────
User not admin                  403
User not store owner            403
Accessing other's store         403
```

## Database Query Optimization

### Indexes
- Primary Keys: UUID on all tables
- Foreign Keys: Automatic indexes
- Unique Indexes: (user_id, store_id) on Ratings

### Common Queries
```sql
-- Get store with ratings and owner
SELECT * FROM stores
JOIN users ON stores.owner_id = users.id
LEFT JOIN ratings ON stores.id = ratings.store_id
WHERE stores.id = ?

-- Get user's rating for store
SELECT * FROM ratings
WHERE user_id = ? AND store_id = ?

-- Get average rating
SELECT AVG(rating) FROM ratings
WHERE store_id = ?
```

## Security Measures

### Password Security
- **Hashing**: bcryptjs with 10 salt rounds
- **Comparison**: Constant-time comparison
- **Storage**: Never stored in plain text

### JWT Security
- **Secret**: Strong random string
- **Expiration**: 24 hours
- **Payload**: userId and role only
- **Transport**: Bearer token in Authorization header

### Input Validation
- **Frontend**: Real-time validation feedback
- **Backend**: Server-side validation always
- **Database**: Constraints and unique indexes

### CORS Configuration
```javascript
const corsOptions = {
  origin: 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
}
```

## Scalability Considerations

### Database
- Connection pooling (default: 10 connections)
- Query optimization with indexes
- Consider partitioning for large tables

### Backend
- Stateless design for horizontal scaling
- Load balancing ready
- Caching layer (Redis) could be added

### Frontend
- Code splitting for smaller bundles
- Component lazy loading
- Asset compression

## Performance Metrics

### Response Times
- Auth endpoints: < 200ms
- Admin dashboard: < 500ms
- Store listing: < 300ms
- Rating submission: < 200ms

### Database Operations
- User lookup: O(1) with index
- Store filtering: O(n) with LIKE (consider full-text search)
- Rating aggregation: O(n) (could cache)

## Testing Strategy

### Unit Tests
- Validator functions
- JWT utility functions
- Helper functions

### Integration Tests
- API endpoint flows
- Database operations
- Authentication flows

### E2E Tests
- User registration to rating submission
- Admin user management
- Store owner rating viewing

## Deployment Checklist

### Backend
- [ ] Update JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Configure production database URL
- [ ] Enable HTTPS
- [ ] Set up environment variables
- [ ] Configure CORS for production domain
- [ ] Set up error logging
- [ ] Configure database backups

### Frontend
- [ ] Update API_URL to production backend
- [ ] Build for production
- [ ] Configure CDN
- [ ] Enable caching
- [ ] Set up error tracking
- [ ] Configure analytics

## Monitoring & Logging

### Recommended Tools
- **Logging**: Winston, Morgan
- **Error Tracking**: Sentry, Rollbar
- **Performance**: New Relic, Datadog
- **Uptime**: Pingdom, Statuspages

## Future Enhancements

### Short Term
- [ ] Email verification
- [ ] Password reset
- [ ] Profile editing
- [ ] Store images

### Medium Term
- [ ] Advanced search (Elasticsearch)
- [ ] Recommendation system
- [ ] User notifications
- [ ] Rating reply system

### Long Term
- [ ] Mobile app
- [ ] Analytics dashboard
- [ ] Machine learning predictions
- [ ] Integration with payment systems

## Code Standards

### Naming Conventions
- `camelCase` for variables and functions
- `PascalCase` for components and classes
- `snake_case` for database columns
- `UPPER_SNAKE_CASE` for constants

### File Organization
- One component per file
- Utility functions grouped by domain
- Models organized by entity type
- Controllers grouped by feature

### Code Style
- ES6+ syntax
- Async/await for promises
- Arrow functions for callbacks
- Template literals for strings

## Documentation Standards

- JSDoc comments for functions
- README files in each directory
- API documentation with examples
- Architecture diagrams
