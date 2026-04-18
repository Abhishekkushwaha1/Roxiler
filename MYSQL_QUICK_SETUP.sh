#!/bin/bash

# MySQL Quick Setup Script for Store Rating System
# This script helps you set up MySQL for the application

echo "🗄️  Store Rating System - MySQL Quick Setup"
echo "================================================"

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed."
    echo ""
    echo "📦 Install MySQL:"
    echo "   macOS:   brew install mysql"
    echo "   Linux:   sudo apt-get install mysql-server"
    echo "   Windows: Download from https://dev.mysql.com/downloads/mysql/"
    exit 1
fi

echo "✅ MySQL found: $(mysql --version)"
echo ""

# Check if MySQL is running
if mysql -u root -e "SELECT 1" &>/dev/null 2>&1; then
    echo "✅ MySQL is running"
else
    echo "⚠️  MySQL is not running. Starting..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew services start mysql
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        sudo service mysql start
    fi
fi

echo ""
echo "📝 Creating database..."

# Create database
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS store_rating_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if [ $? -eq 0 ]; then
    echo "✅ Database 'store_rating_db' created successfully"
else
    echo "❌ Failed to create database. Check your MySQL root password."
    exit 1
fi

echo ""
echo "✅ MySQL setup complete!"
echo ""
echo "🚀 Next steps:"
echo "   1. cd backend"
echo "   2. npm install"
echo "   3. npm run seed (optional - for sample data)"
echo "   4. npm run dev"
echo ""
echo "   5. In another terminal:"
echo "      cd frontend"
echo "      npm install"
echo "      npm start"
echo ""
echo "📱 Access application at http://localhost:3000"
