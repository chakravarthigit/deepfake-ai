#!/bin/bash
# Deepfake Detection System - Setup Script

echo "=========================================="
echo "  AI DEEPFAKE DETECTION - SETUP"
echo "=========================================="

# Backend setup
echo "[1/2] Setting up Backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python -m venv venv
fi

# Activate virtual environment
source venv/Scripts/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

cd ..

# Frontend setup
echo "[2/2] Setting up Frontend..."
cd frontend

# Install dependencies
echo "Installing Node dependencies..."
npm install

cd ..

echo ""
echo "=========================================="
echo "  SETUP COMPLETE!"
echo "=========================================="
echo ""
echo "To start the system:"
echo "  1. Start Backend: cd backend && ./venv/Scripts/python run.py"
echo "  2. Start Frontend: cd frontend && npm start"
echo ""
echo "Or use the startup script: ./start.bat"
echo ""
