#!/bin/bash
# ============================================================
# Double-click this file on Mac to start the Word Cloud app
# ============================================================

cd "$(dirname "$0")"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo ""
    echo "  ❌ Node.js is not installed!"
    echo ""
    echo "  Please download and install it from:"
    echo "  👉 https://nodejs.org/"
    echo ""
    echo "  Choose the LTS version, install it, then double-click this file again."
    echo ""
    read -p "  Press Enter to close..."
    exit 1
fi

echo ""
echo "  Starting Word Cloud App..."
echo ""

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "  Installing dependencies (first time only)..."
    npm install
    echo ""
fi

# Start the app
npm start
