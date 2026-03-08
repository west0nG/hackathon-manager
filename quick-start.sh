#!/bin/bash

# Hackathon Manager Quick Start Script
# Run this to set up everything in one go

set -e

echo "🏆 Hackathon Manager - Quick Start"
echo "=================================="
echo ""

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
  echo "❌ Please run this script from the hackathon-manager directory"
  exit 1
fi

# Step 1: Generate passwords
echo "📝 Step 1: Generating passwords for 10 accounts..."
cd scripts
node generate-passwords.js 10 > ../.passwords.txt
echo "✅ Passwords saved to .passwords.txt (keep this file secure!)"
echo ""

# Step 2: Setup Playwright
echo "🎭 Step 2: Setting up Playwright automation..."
bash playwright-setup.sh
echo ""

# Step 3: Setup Dashboard
echo "🖥️  Step 3: Setting up Next.js dashboard..."
cd ../dashboard
npm install
echo "✅ Dashboard dependencies installed"
echo ""

# Step 4: Create .env.local template
if [ ! -f ".env.local" ]; then
  cp .env.local.example .env.local
  echo "⚠️  Created .env.local - Please fill in your Supabase credentials"
else
  echo "ℹ️  .env.local already exists - skipping"
fi
echo ""

# Final instructions
echo "=================================="
echo "✅ Setup Complete!"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Create a Supabase project:"
echo "   - Go to https://supabase.com"
echo "   - Create new project"
echo "   - Run docs/supabase-setup.sql in SQL Editor"
echo "   - Copy URL and anon key to dashboard/.env.local"
echo ""
echo "2. Register your first account:"
echo "   cd scripts"
echo "   node register-account.js 01"
echo ""
echo "3. Start the dashboard:"
echo "   cd dashboard"
echo "   npm run dev"
echo ""
echo "4. Test auto-submit (optional):"
echo "   cd scripts"
echo "   node devpost-submit.mjs <email> <password> <hackathon-url>"
echo ""
echo "🚀 Happy hacking!"
