#!/bin/bash

# GitHub Push Script for Debt Defense Landing Page
# Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if username provided
if [ -z "$1" ]; then
    echo -e "${RED}Error: Please provide your GitHub username${NC}"
    echo "Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME"
    exit 1
fi

USERNAME=$1
REPO_NAME="debt-defense-landing"

echo -e "${YELLOW}========================================${NC}"
echo -e "${YELLOW}  Debt Defense Landing - GitHub Push   ${NC}"
echo -e "${YELLOW}========================================${NC}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: package.json not found!${NC}"
    echo "Please run this script from the 'app' folder."
    exit 1
fi

echo -e "${GREEN}✓ Found package.json${NC}"

# Initialize git if not already
echo ""
echo "→ Initializing git repository..."
if [ ! -d ".git" ]; then
    git init
    git branch -M main
    echo -e "${GREEN}✓ Git initialized${NC}"
else
    echo -e "${GREEN}✓ Git already initialized${NC}"
fi

# Add all files
echo ""
echo "→ Adding files to git..."
git add .
echo -e "${GREEN}✓ Files added${NC}"

# Commit
echo ""
echo "→ Creating commit..."
git commit -m "Initial commit - Debt Defense Landing Page" || echo -e "${YELLOW}⚠ Nothing new to commit${NC}"

# Add remote
echo ""
echo "→ Adding GitHub remote..."
REMOTE_URL="https://github.com/$USERNAME/$REPO_NAME.git"
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"
echo -e "${GREEN}✓ Remote added: $REMOTE_URL${NC}"

# Push
echo ""
echo "→ Pushing to GitHub..."
echo -e "${YELLOW}  You may need to enter your GitHub credentials...${NC}"
git push -u origin main
echo ""
echo -e "${GREEN}✓ Successfully pushed to GitHub!${NC}"

echo ""
echo -e "${YELLOW}========================================${NC}"
echo -e "${GREEN}  🎉 All done! Next steps:${NC}"
echo -e "${YELLOW}========================================${NC}"
echo ""
echo "1. Go to: https://github.com/$USERNAME/$REPO_NAME"
echo "2. Visit: https://vercel.com/new"
echo "3. Import your repository"
echo "4. Click Deploy!"
echo ""
echo -e "${YELLOW}Your site will be live in ~1 minute!${NC}"
