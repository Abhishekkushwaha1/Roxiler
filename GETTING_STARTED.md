# Getting Started Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **MySQL** (v5.7 or higher)
- **Git** (optional, for version control)

## 🚀 Quick Setup (5 minutes)

### Step 1: Start MySQL
Make sure MySQL is running on your system:
```bash
# macOS (using Homebrew)
brew services start mysql

# Linux
sudo service mysql start

# Windows
# Start the MySQL service from Services menu
```

### Step 2: Create Database
```bash
createdb store_rating_db
```

### Step 3: Backend Setup
```bash
cd backend
npm install
npm run dev
```

The backend will start on `http://localhost:5000`

### Step 4: Frontend Setup (Open new terminal)
```bash
cd frontend
npm install
npm start
```

The frontend will open at `http://localhost:3000`

## 🌱 Seed Sample Data (Optional)

To populate the database with test data and users:

```bash
cd backend
npm run seed
```

This creates:
- 1 Admin user
- 2 Store Owner users
- 2 Regular users
- 4 Sample stores
- 6 Sample ratings

**Test Credentials:**
```
Admin: admin@example.com / Admin@123
Store Owner 1: owner1@example.com / Owner@123
Store Owner 2: owner2@example.com / Owner@456
User 1: user@example.com / User@123
User 2: testuser@example.com / Test@456
```

## 📊 Database Setup (Manual)

If you prefer to set up the database manually:

```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE store_rating_db;

# Connect to database
\c store_rating_db

# Tables will be created automatically when you run the backend
```

## 🔧 Environment Configuration

### Backend (.env)
```
PORT=5000
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=your_jwt_secret_change_in_production
NODE_ENV=development
```

### Frontend (.env) - Optional
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎯 Testing the Application

### 1. Register New User
1. Go to `http://localhost:3000/register`
2. Fill in the form with valid data:
   - Name: 20-60 characters
   - Email: Valid email format
   - Password: 8-16 chars, 1 uppercase, 1 special character
   - Role: Choose from dropdown

### 2. Login
1. Go to `http://localhost:3000/login`
2. Use credentials from registration or seed data

### 3. Admin Features
- Admin can create users and stores
- View dashboard with statistics
- Filter and search users and stores
- View all ratings

### 4. User Features
- Browse stores
- Search stores by name/address
- Submit ratings (1-5 stars)
- View store details and ratings

### 5. Store Owner Features
- View your own stores
- See customer ratings
- View average ratings

## 🐛 Troubleshooting

### MySQL Connection Error
**Error:** `connect ECONNREFUSED 127.0.0.1:3306`

**Solution:**
```bash
# Check if MySQL is running
brew services list  # macOS
sudo service mysql status  # Linux

# Start MySQL
brew services start mysql  # macOS
sudo service mysql start  # Linux
```

### Port Already in Use
**Error:** `listen EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Kill the process using port 5000
lsof -ti:5000 | xargs kill -9  # macOS/Linux

# Or change PORT in backend/.env
PORT=5001
```

### Node Modules Issues
```bash
# Delete and reinstall
rm -rf node_modules
npm install
```

### Database Already Exists Error
```bash
# Drop and recreate
dropdb store_rating_db
createdb store_rating_db
```

## 📁 Project Structure

```
Roxiler/
├── backend/                    # Express.js server
│   ├── config/                 # Database configuration
│   ├── models/                 # Sequelize models
│   ├── controllers/            # Route controllers
│   ├── routes/                 # API routes
│   ├── middleware/             # Custom middleware
│   ├── utils/                  # Utilities
│   ├── package.json
│   ├── .env                    # Environment variables
│   ├── server.js               # Entry point
│   └── seed.js                 # Database seeder
│
├── frontend/                   # React.js app
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API services
│   │   ├── context/            # Context API
│   │   ├── App.js              # Main component
│   │   └── index.js            # Entry point
│   ├── public/                 # Static files
│   └── package.json
│
├── README.md                   # Main documentation
└── .gitignore
```

## 🔐 Security Notes

1. **JWT Secret**: Change in production
2. **Password Storage**: Hashed with bcrypt (10 salt rounds)
3. **CORS**: Configure for production domain
4. **Database**: Use strong credentials in production
5. **HTTPS**: Use in production
6. **Token Expiry**: 24 hours (configurable)

## 📝 API Endpoints Summary

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
POST   /api/auth/logout        - Logout user
GET    /api/auth/me            - Get current user
```

### Admin
```
GET    /api/admin/dashboard    - Dashboard statistics
POST   /api/admin/users        - Create user
POST   /api/admin/stores       - Create store
GET    /api/admin/users        - List users (with filters)
GET    /api/admin/stores       - List stores
GET    /api/admin/ratings      - View all ratings
```

### Users
```
GET    /api/user/stores        - Get all stores
GET    /api/user/stores/:id    - Get store details
POST   /api/user/ratings       - Submit rating
```

### Store Owners
```
GET    /api/store-owner/stores            - My stores
GET    /api/store-owner/stores/:id/ratings - Store ratings
```

## 💡 Tips

1. **First Admin User**: Create through registration with admin role, or edit via database
2. **Test Email**: Use different email addresses for each test account
3. **Check Logs**: Look at terminal logs for API errors
4. **Browser DevTools**: Check Network tab to see API calls
5. **React DevTools**: Browser extension to inspect components

## 🚢 Deployment

For deployment information, see:
- Backend: `backend/SETUP.md`
- Frontend: `frontend/SETUP.md`

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the README.md for detailed documentation
3. Check API endpoint documentation
4. Review error messages in browser console and terminal

## ✅ Checklist

- [ ] MySQL installed and running
- [ ] Node.js and npm installed
- [ ] Database created
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access `http://localhost:3000`
- [ ] Can register new account
- [ ] Can login successfully
- [ ] Sample data seeded (optional)

## 🎉 You're Ready!

Your Store Rating System is now ready to use. Start by:
1. Registering an account
2. Exploring the features based on your role
3. Testing the rating system
4. Trying different roles and features

Enjoy! 🚀
