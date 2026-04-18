# PostgreSQL to MySQL Migration Guide

## ✅ Migration Complete

The Store Rating System has been successfully migrated from PostgreSQL to MySQL. All configuration files, dependencies, and documentation have been updated.

## What Changed

### 1. **Backend Configuration**

#### `.env` File
**Before:**
```
PORT=5000
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

**After:**
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=store_rating_db
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

#### `backend/config/database.js`
- Changed Sequelize dialect from `postgres` to `mysql`
- Updated connection from URL-based to individual parameters (host, user, password, port, database)

### 2. **Dependencies**

**Before:**
- `pg` (PostgreSQL driver)

**After:**
- `mysql2` (MySQL driver)

**Update command:**
```bash
cd backend
npm uninstall pg
npm install mysql2
```

### 3. **Database Setup**

#### PostgreSQL
```bash
createdb store_rating_db
```

#### MySQL
```bash
mysql -u root -p
CREATE DATABASE store_rating_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

## Setup Instructions for MySQL

### macOS (with Homebrew)
```bash
# Install MySQL
brew install mysql

# Start MySQL service
brew services start mysql

# Access MySQL
mysql -u root
```

### Linux (Ubuntu/Debian)
```bash
# Install MySQL
sudo apt-get install mysql-server

# Start MySQL service
sudo service mysql start

# Access MySQL
sudo mysql -u root
```

### Windows
1. Download MySQL Community Server from https://dev.mysql.com/downloads/mysql/
2. Run the installer
3. Complete the setup wizard
4. MySQL will start as a service

## Running the Application

### Step 1: Create Database
```bash
mysql -u root -p

# Enter your MySQL root password, then:
CREATE DATABASE store_rating_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Seed Database (Optional - with sample data)
```bash
npm run seed
```

### Step 4: Start Backend
```bash
npm run dev
# Backend runs on http://localhost:5000
```

### Step 5: Install & Start Frontend
```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

## Configuration Notes

- **MySQL Host:** `localhost` (default)
- **MySQL Port:** `3306` (default)
- **MySQL User:** `root` (default)
- **Database Charset:** `utf8mb4` (supports emojis and special characters)
- **Collation:** `utf8mb4_unicode_ci` (case-insensitive sorting)

## Updating Environment Variables

Edit `backend/.env` to match your MySQL setup:

```env
DB_HOST=your_mysql_host        # Default: localhost
DB_USER=your_mysql_user        # Default: root
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating_db        # Keep as is
DB_PORT=3306                   # Default MySQL port
```

## Testing MySQL Connection

```bash
# Test MySQL is running
mysql -u root -p -e "SELECT VERSION();"

# Check if database was created
mysql -u root -p -e "SHOW DATABASES;"

# Connect to the database
mysql -u root -p store_rating_db
```

## Troubleshooting

### "Can't connect to MySQL server"
```bash
# Check if MySQL is running
brew services list | grep mysql  # macOS
sudo service mysql status         # Linux

# Start MySQL
brew services start mysql         # macOS
sudo service mysql start          # Linux
```

### "Access denied for user 'root'"
- Verify `DB_PASSWORD` in `.env` matches your MySQL root password
- Reset MySQL password if needed

### "Unknown database 'store_rating_db'"
- Run the database creation command above
- Ensure the command completed successfully

## Reverting to PostgreSQL (Optional)

If you need to switch back to PostgreSQL:

1. Reinstall `pg` package:
   ```bash
   npm uninstall mysql2
   npm install pg
   ```

2. Update `.env`:
   ```
   DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
   ```

3. Update `backend/config/database.js` to use PostgreSQL dialect

## Documentation Updated

The following files have been updated to reflect MySQL:
- ✅ `README.md`
- ✅ `GETTING_STARTED.md`
- ✅ `backend/SETUP.md`
- ✅ `ARCHITECTURE.md`
- ✅ `PROJECT_SUMMARY.md`
- ✅ `ENV_CONFIG.md`
- ✅ `COMMANDS.sh`
- ✅ `VISUAL_GUIDE.md`
- ✅ `COMPLETION_REPORT.md`
- ✅ `INDEX.md`

## Support

For MySQL-specific help, visit: https://dev.mysql.com/doc/

For Sequelize MySQL configuration: https://sequelize.org/docs/v6/databases/mysql/
