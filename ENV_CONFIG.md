# Environment Configuration Guide

## Backend Environment Variables (.env)

### Development Environment
```env
PORT=5000
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=store_rating_system_dev_secret_change_in_production
NODE_ENV=development
```

### Production Environment
```env
PORT=5000
DATABASE_URL=postgres://prod_user:prod_password@prod-db-host:5432/store_rating_production
JWT_SECRET=use_a_strong_random_string_here_at_least_32_chars
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
LOG_LEVEL=info
```

### Staging Environment
```env
PORT=5000
DATABASE_URL=postgres://staging_user:staging_password@staging-db-host:5432/store_rating_staging
JWT_SECRET=staging_secret_random_string_at_least_32_chars
NODE_ENV=staging
CORS_ORIGIN=https://staging.yourdomain.com
```

## Frontend Environment Variables (.env)

### Development
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

### Production
```env
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_ENV=production
```

### Staging
```env
REACT_APP_API_URL=https://api-staging.yourdomain.com/api
REACT_APP_ENV=staging
```

## 🔐 Generating JWT Secret

### Using OpenSSL (Recommended)
```bash
openssl rand -hex 32
# Output: a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2
```

### Using Node.js
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Using Python
```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

## 📝 Complete Backend .env Template

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DATABASE_URL=postgres://username:password@localhost:5432/store_rating_db
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=store_rating_db

# JWT Configuration
JWT_SECRET=your_random_secret_string_here_32_characters_minimum
JWT_EXPIRATION=24h

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=info
LOG_FILE=./logs/app.log

# Email Configuration (Optional - for future use)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@storerating.com

# API Configuration
API_VERSION=v1
API_PREFIX=/api
REQUEST_TIMEOUT=30000

# Session Configuration
SESSION_SECRET=session_secret_random_string

# Rate Limiting (Optional - for future use)
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Redis (Optional - for caching)
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=

# Monitoring & Logging
SENTRY_DSN=

# Environment
APP_NAME=Store Rating System
APP_VERSION=1.0.0
```

## 🌐 Complete Frontend .env Template

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_API_TIMEOUT=30000

# App Configuration
REACT_APP_ENV=development
REACT_APP_APP_NAME=Store Rating System
REACT_APP_APP_VERSION=1.0.0

# Analytics (Optional)
REACT_APP_GA_ID=

# Error Tracking (Optional)
REACT_APP_SENTRY_DSN=

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=false
REACT_APP_ENABLE_ERROR_TRACKING=false
```

## 🔄 Environment-Specific Setup

### Set up .env files for different environments

```bash
# Development
cp backend/.env.example backend/.env.development
cp frontend/.env.example frontend/.env.development

# Production
cp backend/.env.example backend/.env.production
cp frontend/.env.example frontend/.env.production

# Load specific environment
NODE_ENV=production npm start  # Backend
REACT_APP_ENV=production npm start  # Frontend
```

## 🛡️ Security Best Practices

### ✅ DO
- Use strong random strings for secrets (32+ characters)
- Rotate secrets regularly
- Use environment variables for all sensitive data
- Keep .env files in .gitignore
- Use different secrets for each environment
- Use HTTPS in production
- Regularly update dependencies

### ❌ DON'T
- Commit .env files to version control
- Use weak or predictable secrets
- Share secrets via email or chat
- Use same secret across environments
- Hardcode values in code
- Store secrets in comments
- Use default/example values in production

## 📋 .env File Locations

```
Roxiler/
├── backend/
│   └── .env              ← Create this
├── frontend/
│   └── .env              ← Create this (optional)
└── .env.example          ← Reference only
```

## 🔍 Verifying Environment Setup

### Backend
```bash
cd backend

# Check if .env exists
test -f .env && echo ".env file found" || echo ".env file not found"

# View .env (be careful with secrets!)
cat .env

# Test database connection
npm run test:db  # If available

# Test JWT secret is set
grep JWT_SECRET .env
```

### Frontend
```bash
cd frontend

# Check if .env exists
test -f .env && echo ".env file found" || echo ".env file not found"

# Build and check environment variables are loaded
npm run build
```

## 🚀 Deploying with Environment Variables

### On Heroku
```bash
heroku config:set PORT=5000
heroku config:set DATABASE_URL=your_production_db_url
heroku config:set JWT_SECRET=your_production_jwt_secret
```

### On AWS
1. Use AWS Secrets Manager or Parameter Store
2. Reference in application startup
3. Or use .env with deployment tool (AWS Amplify, CodeDeploy)

### On Docker
```dockerfile
FROM node:16
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 5000

# Pass environment variables at runtime
CMD ["npm", "start"]
```

Run with:
```bash
docker run -e PORT=5000 \
  -e DATABASE_URL=postgres://... \
  -e JWT_SECRET=... \
  store-rating-app
```

### On Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - PORT=5000
      - DATABASE_URL=postgres://postgres:password@db:5432/store_rating_db
      - JWT_SECRET=your_secret_here
      - NODE_ENV=production
    depends_on:
      - postgres

  postgres:
    image: postgres:14
    environment:
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=store_rating_db
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  postgres_data:
```

## 🧪 Testing Environments

### Local Development
```bash
NODE_ENV=development
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_dev
JWT_SECRET=local_dev_secret_not_secure
```

### Testing
```bash
NODE_ENV=test
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_test
JWT_SECRET=test_secret_not_secure
```

### Staging
```bash
NODE_ENV=staging
DATABASE_URL=postgres://staging_user@staging-host:5432/store_rating_staging
JWT_SECRET=staging_secret_secure_random_string
```

### Production
```bash
NODE_ENV=production
DATABASE_URL=postgres://prod_user@prod-host:5432/store_rating_prod
JWT_SECRET=production_secret_secure_random_strong_string
```

## 📚 Environment Variables Reference

| Variable | Type | Required | Default | Example |
|----------|------|----------|---------|---------|
| PORT | Number | No | 5000 | 5000 |
| NODE_ENV | String | No | development | production |
| DATABASE_URL | String | Yes | - | postgres://user:pass@host/db |
| JWT_SECRET | String | Yes | - | a1b2c3d4e5f6... |
| CORS_ORIGIN | String | No | * | http://localhost:3000 |

## 🔗 Useful Commands

### Generate random secret
```bash
# OpenSSL
openssl rand -hex 32

# Node
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### View .env variables
```bash
# Show all
cat .env

# Search for specific variable
grep JWT_SECRET .env

# Count variables
wc -l .env
```

### Validate .env format
```bash
# Simple check
grep "=" .env | grep -v "^#" | wc -l
```

## 🎓 More Information

- See README.md for overview
- See GETTING_STARTED.md for setup
- See ARCHITECTURE.md for technical details

---

**Last Updated**: April 16, 2026
