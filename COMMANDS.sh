#!/bin/bash
# Quick Commands Reference
# Store Rating System

# ============================================
# DATABASE SETUP
# ============================================

# Create database
createdb store_rating_db

# Drop database
dropdb store_rating_db

# Connect to database
psql -U postgres -d store_rating_db

# ============================================
# BACKEND COMMANDS
# ============================================

cd backend

# Install dependencies
npm install

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Seed database with sample data
npm run seed

# ============================================
# FRONTEND COMMANDS
# ============================================

cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# ============================================
# USEFUL UTILITIES
# ============================================

# Generate JWT secret
openssl rand -hex 32

# Kill process on port 5000 (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Check if MySQL is running (macOS)
brew services list | grep mysql

# Start MySQL (macOS)
brew services start mysql

# Stop MySQL (macOS)
brew services stop mysql

# ============================================
# COMMON WORKFLOWS
# ============================================

# Complete fresh setup
createdb store_rating_db
cd backend && npm install && npm run seed
cd ../frontend && npm install
# Then run: backend: npm run dev, frontend: npm start

# Reset everything
dropdb store_rating_db
createdb store_rating_db
cd backend && npm run seed

# Just run the apps
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd frontend && npm start

# ============================================
# DEBUGGING
# ============================================

# View Node process
ps aux | grep node

# View Port Usage
netstat -tuln | grep 5000  # Linux
netstat -an | grep LISTEN | grep 5000  # macOS

# Check logs
tail -f backend/logs/app.log  # If logging configured

# ============================================
# GIT COMMANDS
# ============================================

# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Store Rating System"

# Add remote
git remote add origin https://github.com/username/Roxiler.git

# Push to repository
git push -u origin main

# ============================================
# DOCKER COMMANDS (if using Docker)
# ============================================

# Build image
docker build -t store-rating-app .

# Run container
docker run -p 5000:5000 -e DATABASE_URL=... store-rating-app

# Docker Compose
docker-compose up -d      # Start services
docker-compose down       # Stop services
docker-compose logs -f    # View logs

# ============================================
# TESTING COMMANDS
# ============================================

# Register test user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User Name",
    "email": "test@example.com",
    "password": "Password@123",
    "address": "123 Test St",
    "role": "user"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password@123"
  }'

# Get current user (replace TOKEN)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"

# ============================================
# ENVIRONMENT SETUP
# ============================================

# Create backend .env
cat > backend/.env << 'EOF'
PORT=5000
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=change_me_to_random_string_in_production
NODE_ENV=development
EOF

# Create frontend .env
cat > frontend/.env << 'EOF'
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
EOF

# ============================================
# DEPLOYMENT
# ============================================

# Build frontend for production
cd frontend && npm run build

# This creates a 'build' folder ready for deployment

# Start production backend
NODE_ENV=production npm start

# ============================================
# MONITORING
# ============================================

# View backend errors
pm2 logs backend

# View frontend build errors
npm run build 2>&1 | tee build.log

# ============================================
# CLEANUP
# ============================================

# Remove node_modules
rm -rf backend/node_modules frontend/node_modules

# Remove build folders
rm -rf backend/dist frontend/build

# Remove logs
rm -rf backend/logs

# Clean npm cache
npm cache clean --force

# ============================================
# SYSTEM COMMANDS
# ============================================

# List all npm global packages
npm list -g --depth=0

# Update npm
npm install -g npm@latest

# Update Node.js (using nvm)
nvm install 16
nvm use 16

# ============================================
# QUICK REFERENCE
# ============================================

# Ports
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
# Database: localhost:5432

# Test Credentials (after seeding)
# Admin:  admin@example.com / Admin@123
# Owner:  owner1@example.com / Owner@123
# User:   user@example.com / User@123

# File Locations
# Backend .env: backend/.env
# Frontend .env: frontend/.env (optional)
# Database: MySQL local or remote

# Documentation
# README.md - Overview
# GETTING_STARTED.md - Quick start
# ARCHITECTURE.md - Technical details
# API_TESTING_GUIDE.md - API documentation
# ENV_CONFIG.md - Environment setup

# ============================================
# PERFORMANCE CHECKS
# ============================================

# Check API response time
time curl http://localhost:5000/api/auth/me -H "Authorization: Bearer TOKEN"

# Check database query time
psql -U postgres -d store_rating_db -c "EXPLAIN ANALYZE SELECT * FROM users;"

# Monitor resource usage
top
# For backend processes: 'node'

# ============================================
# HELP COMMANDS
# ============================================

# Check npm version
npm -v

# Check Node version
node -v

# Check MySQL version
psql --version

# List all environment variables
env | sort

# Search for error in logs
grep ERROR backend/logs/app.log | tail -20

# ============================================
# ADVANCED COMMANDS
# ============================================

# Backup database
pg_dump store_rating_db > backup.sql

# Restore database
psql store_rating_db < backup.sql

# Export data to CSV
psql -U postgres -d store_rating_db \
  -c "COPY users TO STDOUT WITH CSV HEADER" > users.csv

# ============================================
# Notes
# ============================================
# - Always start MySQL before running backend
# - Create .env files before running applications
# - Use npm run dev for backend development
# - Use npm start for frontend development
# - Check documentation for detailed setup
# - Keep .env files secure and never commit them
