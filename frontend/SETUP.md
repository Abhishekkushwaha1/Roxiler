# Frontend Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure API Endpoint (Optional)
Create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:5000/api
```

If not set, defaults to `http://localhost:5000/api`

### 3. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.js
│   │   ├── PrivateRoute.js
│   │   └── StoreCard.js
│   ├── pages/              # Page components
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── AdminDashboard.js
│   │   ├── UserStores.js
│   │   └── StoreOwnerDashboard.js
│   ├── services/           # API service
│   │   └── api.js
│   ├── context/            # React Context
│   │   └── AuthContext.js
│   ├── App.js              # Main app component
│   └── index.js            # Entry point
├── public/                 # Static files
│   └── index.html
└── package.json
```

## Key Components

### AuthContext
Provides authentication state and methods:
- `user` - Current logged-in user
- `token` - JWT token
- `loading` - Loading state
- `login()` - Login function
- `register()` - Register function
- `logout()` - Logout function

### PrivateRoute
Protects routes that require authentication:
- Checks if user is logged in
- Checks user role if required
- Redirects to login if not authenticated

### API Service
Centralized API calls with axios:
- Automatic JWT token injection
- Base URL configuration
- Error handling

## Routing

```
/                 → Home (public)
/login            → Login (public)
/register         → Register (public)
/admin            → Admin Dashboard (admin only)
/stores           → User Stores (user only)
/my-stores        → Store Owner Dashboard (store_owner only)
```

## Authentication Flow

1. User registers or logs in
2. Token is stored in localStorage
3. AuthContext updates user state
4. Private routes check user role
5. API calls automatically include token
6. Token is removed on logout

## Styling

All components use CSS files with:
- Responsive design
- Mobile-first approach
- Consistent color scheme
- Hover effects and transitions

## State Management

Uses React Context API for:
- Authentication state
- User information
- JWT token storage

Local component state for:
- Form inputs
- UI interactions
- Data fetching state

## Error Handling

- API errors display in error messages
- Form validation before submission
- Authentication errors redirect to login
- Network errors show user-friendly messages

## Development Tools

### Hot Reloading
Changes automatically reload in browser

### React Developer Tools
Browser extension for component inspection

### Network Tab
Monitor API calls and responses

## Common Issues

### CORS Errors
- Ensure backend is running
- Check API URL in .env
- Verify backend CORS settings

### Token Expired
- User is automatically logged out
- Redirects to login page
- New token generated on re-login

### API Calls Failing
- Check backend server is running
- Verify API_URL is correct
- Check network tab for errors

## Testing

Manual testing checklist:
- [ ] Register with valid data
- [ ] Register validation errors
- [ ] Login with correct credentials
- [ ] Login errors
- [ ] Admin dashboard loads
- [ ] User can view stores
- [ ] Rating submission works
- [ ] Logout functionality
- [ ] Protected routes redirect
- [ ] Responsive design on mobile

## Building for Production

```bash
npm run build
```

Creates optimized build in `build/` directory.
Ready to deploy to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting provider

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| REACT_APP_API_URL | http://localhost:5000/api | Backend API URL |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Code splitting with React.lazy
- Memoization for components
- Optimized re-renders
- Efficient CSS selectors
- Image optimization
