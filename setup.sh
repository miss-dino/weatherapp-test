#!/bin/bash

echo "🔍 Checking for Node.js installation..."

if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js is installed: $NODE_VERSION"
    
    if command -v npm &> /dev/null; then
        NPM_VERSION=$(npm --version)
        echo "✅ npm is installed: $NPM_VERSION"
        
        echo ""
        echo "📦 Installing dependencies..."
        npm install
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Setup complete!"
            echo ""
            echo "🚀 To start the app, run:"
            echo "   npm run dev"
        else
            echo "❌ Failed to install dependencies"
            exit 1
        fi
    else
        echo "❌ npm not found. Please reinstall Node.js from nodejs.org"
        exit 1
    fi
else
    echo "❌ Node.js is not installed"
    echo ""
    echo "📥 Please install Node.js:"
    echo "   1. Visit https://nodejs.org/"
    echo "   2. Download the LTS version for macOS"
    echo "   3. Run the installer (.pkg file)"
    echo "   4. Restart your terminal"
    echo "   5. Run this script again: ./setup.sh"
    exit 1
fi
