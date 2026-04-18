# Quick Visual Guide

## 🚀 Getting Started in 3 Steps

```
Step 1: Setup Database
┌─────────────────────────┐
│ Open Terminal           │
│ $ createdb store_rating_db
└─────────────────────────┘
                ▼
Step 2: Start Backend
┌─────────────────────────┐
│ $ cd backend           │
│ $ npm install          │
│ $ npm run dev          │
│ (Runs on :5000)        │
└─────────────────────────┘
                ▼
Step 3: Start Frontend
┌─────────────────────────┐
│ $ cd frontend          │
│ $ npm install          │
│ $ npm start            │
│ (Opens :3000)          │
└─────────────────────────┘
                ▼
        Ready to Use!
```

## 👥 Role-Based Access

```
┌─────────────────────────────────────────┐
│         User Registration               │
└────────────┬────────────────────────────┘
             │
      ┌──────┴──────┐
      │             │
      ▼             ▼
   User        Store Owner
   ├─ Browse     ├─ View My Stores
   ├─ Search     ├─ Check Ratings
   ├─ Rate       ├─ See Avg Rating
   └─ Review     └─ Track Feedback
                        │
                        ▼
                      Admin
                   ├─ Manage Users
                   ├─ Manage Stores
                   ├─ View All Ratings
                   └─ Dashboard
```

## 📊 Data Flow

```
User Action
    │
    ▼
Frontend (React)
    │
    ├─ Form Validation
    ├─ State Management
    └─ API Call
        │
        ▼
Backend API (Express)
    │
    ├─ Authentication Check
    ├─ Authorization Check
    ├─ Business Logic
    └─ Database Query
        │
        ▼
Database (MySQL)
    │
    ├─ Data Storage
    ├─ Relationships
    └─ Validation
        │
        ▼
Response Back to Frontend
    │
    ▼
Update UI
```

## 🔐 Authentication Flow

```
Registration/Login
    │
    ▼
┌─────────────────────────┐
│ Validate Input          │
│ - Email format          │
│ - Password strength     │
│ - Name length           │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Check Database          │
│ - Email exists?         │
│ - User valid?           │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Hash Password (bcrypt)  │
│ Generate JWT Token      │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Return Token + User     │
│ Store in localStorage   │
└────────────┬────────────┘
             │
             ▼
All Future Requests
    │
    └─ Token in Header
       "Authorization: Bearer TOKEN"
```

## 📁 File Organization

```
Frontend/                     Backend/
├── src/                      ├── models/
│   ├── components/           │   ├── User.js
│   │   ├── Navbar.js         │   ├── Store.js
│   │   ├── PrivateRoute.js   │   └── Rating.js
│   │   └── StoreCard.js      │
│   ├── pages/                ├── controllers/
│   │   ├── Home.js           │   ├── authController.js
│   │   ├── Login.js          │   ├── adminController.js
│   │   ├── Register.js       │   ├── userController.js
│   │   ├── AdminDashboard    │   └── storeOwnerController.js
│   │   ├── UserStores        │
│   │   └── StoreOwnerDash    ├── routes/
│   ├── services/             │   ├── auth.js
│   │   └── api.js            │   ├── admin.js
│   ├── context/              │   ├── user.js
│   │   └── AuthContext.js    │   └── storeOwner.js
│   ├── App.js                │
│   └── index.js              ├── middleware/
│                             │   └── auth.js
                              ├── utils/
                              │   ├── validators.js
                              │   └── jwt.js
                              └── server.js
```

## 🔄 API Workflow Example

```
User wants to rate a store:

1. User navigates to store
   │
   ├─ GET /api/user/stores/:id  (fetch store & ratings)
   │
   ▼
2. User fills rating form
   │
   ├─ Fill rating (1-5)
   ├─ Fill optional review
   ├─ Click submit
   │
   ▼
3. Frontend validates
   │
   ├─ Check rating: 1-5? ✓
   ├─ Check review: <500 chars? ✓
   │
   ▼
4. Send to backend
   │
   ├─ POST /api/user/ratings
   ├─ Include: { store_id, rating, review }
   ├─ Include: Authorization header with token
   │
   ▼
5. Backend processes
   │
   ├─ Verify token ✓
   ├─ Check user role ✓
   ├─ Validate data ✓
   ├─ Query database (upsert rating) ✓
   │
   ▼
6. Return response
   │
   ├─ Status: 201 (new) or 200 (updated)
   ├─ Data: Updated rating
   │
   ▼
7. Frontend updates UI
   │
   ├─ Show success message
   ├─ Refresh store ratings
   ├─ Update avg rating
```

## 📊 Database Schema

```
┌──────────────────────┐
│       Users          │
├──────────────────────┤
│ id (PK)              │
│ name                 │
│ email (UNIQUE)       │
│ password (hashed)    │
│ address              │
│ role                 │
│ created_at           │
└──────────┬───────────┘
           │
           ├─ has many Stores
           └─ has many Ratings
           
           
┌──────────────────────┐
│      Stores          │
├──────────────────────┤
│ id (PK)              │
│ name                 │
│ address              │
│ owner_id (FK)───────┐│
│ created_at           │
└──────────┬───────────┘│
           │            │
           └─ has many  │
             Ratings    │
                        │
           ┌────────────┘
           │
           ▼
┌──────────────────────┐
│      Ratings         │
├──────────────────────┤
│ id (PK)              │
│ user_id (FK)◄────────┤─ belongs to User
│ store_id (FK)◄───────┤─ belongs to Store
│ rating               │
│ review               │
│ created_at           │
└──────────────────────┘
Unique Index: (user_id, store_id)
```

## 🎯 Feature Matrix

```
Feature                 Admin   User    Owner
────────────────────────────────────────────
Register/Login          ✓       ✓       ✓
View Dashboard          ✓       ✗       ✗
Add Users               ✓       ✗       ✗
Add Stores              ✓       ✗       ✗
Browse Stores           ✓       ✓       ✓
Search Stores           ✓       ✓       ✓
Submit Rating           ✓       ✓       ✗
Update Rating           ✓       ✓       ✗
View All Ratings        ✓       ✗       ✗
View Store Ratings      ✓       ✓       ✓
View Own Ratings        ✗       ✓       ✗
View Customer Ratings   ✗       ✗       ✓
Filter Users            ✓       ✗       ✗
Filter Stores           ✓       ✓       ✓
```

## 🔐 Security Layers

```
Input Data
    │
    ▼
┌─────────────────┐
│ Frontend        │
│ Validation      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ API Request     │
│ (HTTPS only)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ JWT             │
│ Verification    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Role            │
│ Authorization   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Backend         │
│ Validation      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Database        │
│ Constraints     │
└────────┬────────┘
         │
         ▼
    Safe Storage
```

## 📞 Troubleshooting Tree

```
Application Won't Start?
├─ Backend error?
│  ├─ Check MySQL running
│  ├─ Check DATABASE_URL in .env
│  ├─ Check port 5000 available
│  └─ Check npm install completed
│
├─ Frontend error?
│  ├─ Check npm install completed
│  ├─ Check port 3000 available
│  ├─ Check API_URL in .env
│  └─ Check backend running
│
└─ Database error?
   ├─ Check MySQL running
   ├─ Check database created
   ├─ Check credentials
   └─ Check network connection


Can't Login?
├─ Check email exists
├─ Check password is correct
├─ Check role assigned
└─ Check database has data


API Errors?
├─ 400: Check input validation
├─ 401: Check JWT token
├─ 403: Check user role
└─ 500: Check server logs
```

## 🚀 Deployment Readiness

```
Before Deploying:

Frontend ✓
├─ [ ] npm build succeeds
├─ [ ] Environment variables set
├─ [ ] API URL correct
└─ [ ] No console errors

Backend ✓
├─ [ ] Environment variables set
├─ [ ] JWT_SECRET changed
├─ [ ] Database connected
├─ [ ] NODE_ENV=production
└─ [ ] CORS configured

Database ✓
├─ [ ] MySQL running
├─ [ ] Database created
├─ [ ] Backups configured
└─ [ ] Monitoring enabled

Security ✓
├─ [ ] HTTPS enabled
├─ [ ] Secrets secured
├─ [ ] Password hashing on
└─ [ ] CORS limited
```

## 📈 Performance Expectations

```
Operation              Expected Time
────────────────────────────────────
Register User          < 200ms
Login User             < 200ms
Get Stores List        < 300ms
Search Stores          < 400ms
Submit Rating          < 200ms
Get Dashboard          < 500ms
Update Rating          < 200ms

Database Queries:
- User lookup          O(1) - indexed
- Store filtering      O(n) - like search
- Rating aggregation   O(n) - count/avg
```

---

**Quick Access:**
- 🌐 Frontend: `http://localhost:3000`
- 🔌 Backend: `http://localhost:5000`
- 📚 Docs: See INDEX.md
- 🆘 Help: See GETTING_STARTED.md
