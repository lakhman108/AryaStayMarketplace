#!/bin/bash
set -e

echo "🚀 AryaStay Marketplace Deployment"
echo "=================================="

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Pull latest code
echo -e "${YELLOW}📥 Pulling latest code...${NC}"
git pull origin main

# Backend
echo -e "${YELLOW}🔧 Updating backend...${NC}"
cd backend
npm install --production
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

# Run migrations
if [ -f "package.json" ] && grep -q "migrate" package.json; then
    echo -e "${YELLOW}🗄️  Running database migrations...${NC}"
    npm run migrate
    echo -e "${GREEN}✓ Migrations complete${NC}"
fi

cd ..

# Frontend
echo -e "${YELLOW}🎨 Building frontend...${NC}"
cd frontend
npm install --production
npm run build
echo -e "${GREEN}✓ Frontend built successfully${NC}"

cd ..

# Create logs directory if it doesn't exist
mkdir -p logs

# Restart services
if command -v pm2 &> /dev/null; then
    echo -e "${YELLOW}♻️  Restarting services with PM2...${NC}"
    pm2 restart ecosystem.config.js --update-env
    pm2 save
    echo -e "${GREEN}✓ Services restarted${NC}"
    
    # Show status
    echo -e "\n${YELLOW}📊 Current Status:${NC}"
    pm2 status
else
    echo -e "${YELLOW}⚠️  PM2 not found. Please install it with: npm install -g pm2${NC}"
fi

echo -e "\n${GREEN}✅ Deployment complete!${NC}"
echo -e "View logs: pm2 logs"
echo -e "Monitor: pm2 monit"
