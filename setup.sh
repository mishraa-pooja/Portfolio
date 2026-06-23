#!/bin/bash

# Game of Thrones Portfolio - Quick Setup Script
# This script will install dependencies and start the development server

echo "🐉 =========================================="
echo "   GAME OF THRONES 3D PORTFOLIO"
echo "   Winter Is Coming... Setup Is Starting!"
echo "========================================== 🐉"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed!"
    echo "📥 Please install Node.js from https://nodejs.org/"
    echo "   Recommended version: 16 or higher"
    exit 1
fi

# Display Node version
NODE_VERSION=$(node --version)
echo "✅ Node.js $NODE_VERSION detected"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed!"
    exit 1
fi

NPM_VERSION=$(npm --version)
echo "✅ npm $NPM_VERSION detected"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
echo "   This may take 2-5 minutes..."
echo ""

npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎨 Starting development server..."
    echo "   Your portfolio will open at http://localhost:3000"
    echo ""
    echo "⚔️ Press Ctrl+C to stop the server"
    echo ""
    
    # Start development server
    npm run dev
else
    echo ""
    echo "❌ Installation failed!"
    echo "   Please check the error messages above"
    echo "   Try running: npm install manually"
    exit 1
fi
