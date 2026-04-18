#!/bin/bash

# Store Rating System - Database Setup Script

echo "🚀 Setting up Store Rating System database..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if MySQL is running
if ! command -v psql &> /dev/null; then
    echo "❌ MySQL is not installed or not in PATH"
    exit 1
fi

echo -e "${YELLOW}Creating database...${NC}"

# Create database (ignore if already exists)
createdb store_rating_db 2>/dev/null || echo "Database already exists"

echo -e "${GREEN}✓ Database created/verified${NC}"

echo ""
echo -e "${YELLOW}Setting up backend environment...${NC}"

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    cat > backend/.env << EOF
PORT=5000
DATABASE_URL=postgres://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=store_rating_system_jwt_secret_change_in_production
NODE_ENV=development
EOF
    echo -e "${GREEN}✓ Created backend/.env${NC}"
else
    echo "backend/.env already exists"
fi

echo ""
echo -e "${YELLOW}Installing backend dependencies...${NC}"
cd backend
npm install
cd ..
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

echo ""
echo -e "${YELLOW}Installing frontend dependencies...${NC}"
cd frontend
npm install
cd ..
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Start backend: cd backend && npm run dev"
echo "2. Start frontend: cd frontend && npm start"
echo ""
echo "Then open http://localhost:3000 in your browser"
