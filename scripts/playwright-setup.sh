#!/bin/bash

# Install Playwright for DevPost automation
echo "Installing Playwright and dependencies..."

cd ~/.openclaw/workspace/hackathon-manager/scripts

# Create package.json if it doesn't exist
if [ ! -f package.json ]; then
  cat > package.json << 'EOF'
{
  "name": "hackathon-manager-scripts",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "playwright": "^1.48.0",
    "dotenv": "^16.4.5"
  }
}
EOF
fi

npm install

# Install browser binaries
npx playwright install chromium

echo "✅ Playwright setup complete"
