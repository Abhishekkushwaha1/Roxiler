# Store Rating System - Full Stack Application

A complete full-stack web application for managing store ratings with role-based access control (JWT authentication).

## Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Normal User, Store Owner)
- Secure password hashing with bcrypt
- User registration and login

### Admin Features
- Dashboard with total users, stores, and ratings statistics
- Add new users, stores, and ratings
- View and filter users by name, email, address, and role
- View and filter stores
- View all ratings and ratings by store owner

### Normal User Features
- Browse all stores
- Search stores by name and address
- Submit and update ratings (1-5 stars)
- View overall store ratings
- View their own rating for a store

### Store Owner Features
- View their own stores
- View ratings submitted by customers
- See average rating for each store
- Track total number of ratings per store

## Technical Stack

### Backend
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: Custom validators

### Frontend
- **Framework**: React.js
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context API

### Database
- **MySQL** with Sequelize ORM
- **Tables**: Users, Stores, Ratings

## Project Structure

```
Roxiler/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Store.js
│   │   ├── Rating.js
│   │   └── index.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   ├── userController.js
│   │   └── storeOwnerController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── user.js
│   │   └── storeOwner.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   ├── validators.js
│   │   └── jwt.js
│   ├── package.json
│   ├── .env
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   └── StoreCard.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── UserStores.js
│   │   │   └── StoreOwnerDashboard.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with database configuration:
```
PORT=5000
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Create MySQL database:
```bash
createdb store_rating_db
```

5. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional, default is localhost):
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Validation Rules

### User Registration
- **Name**: 20-60 characters
- **Email**: Valid email format
- **Password**: 8-16 characters, minimum 1 uppercase letter, minimum 1 special character
- **Address**: Maximum 400 characters

### Store Information
- **Name**: 20-60 characters
- **Address**: 1-400 characters

### Ratings
- **Rating**: 1-5 stars
- **Review**: Optional text review

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

### Admin Routes (Requires admin role)
- `GET /api/admin/dashboard` - Get dashboard statistics
- `POST /api/admin/users` - Create new user
- `POST /api/admin/stores` - Create new store
- `GET /api/admin/users` - Get all users (with filters)
- `GET /api/admin/stores` - Get all stores (with filters)
- `GET /api/admin/ratings` - Get all ratings

### User Routes (Requires authentication)
- `GET /api/user/stores` - Get all stores (with search/sort)
- `GET /api/user/stores/:storeId` - Get store details and ratings
- `POST /api/user/ratings` - Submit/update rating

### Store Owner Routes (Requires store_owner role)
- `GET /api/store-owner/stores` - Get owned stores
- `GET /api/store-owner/stores/:storeId/ratings` - Get ratings for store

## Key Features Implementation

### JWT Authentication
- Tokens are generated on login/register
- Tokens are stored in localStorage
- Tokens are sent in Authorization header for protected routes
- Token validation on backend for secure access

### Role-Based Access Control
- Middleware checks user role for protected routes
- Routes redirect based on user role
- Admin-only features are restricted
- Store owner features only visible to store owners

### Database Relationships
- User → Stores (one-to-many)
- User → Ratings (one-to-many)
- Store → Ratings (one-to-many)
- One-user-per-store rating uniqueness (composite index)

## Error Handling
- Validation errors with meaningful messages
- Database constraint violations
- Authentication/Authorization failures
- Network error handling on frontend

## Security Features
- Password hashing with bcrypt (salt rounds: 10)
- JWT token expiration (24 hours)
- Role-based access control
- Input validation on both frontend and backend
- CORS configuration

## Future Enhancements
- Email verification
- Password reset functionality
- Star rating visualization
- Image uploads for stores
- Comment/Reply functionality
- Pagination for large datasets
- Advanced filtering options
- User profile management
- Store analytics
- Notification system

## License
MIT

## Author
Built as a comprehensive full-stack application demonstrating modern web development practices.
