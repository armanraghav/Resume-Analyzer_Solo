#!/usr/bin/env python3
"""
Backend startup script for Resume Analyzer
"""
import sys
import os
import subprocess

def install_requirements():
    """Install required packages if not already installed"""
    try:
        import fastapi
        import uvicorn
        import pydantic
        print("✅ All required packages are already installed")
    except ImportError:
        print("📦 Installing required packages...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "backend/requirements.txt"])
        print("✅ Packages installed successfully")

def start_backend():
    """Start the FastAPI backend server"""
    print("🚀 Starting Resume Analyzer Backend...")
    print("📍 Backend will be available at: http://localhost:8000")
    print("🔧 CORS configured for frontend at: http://localhost:8080")
    print("📖 API documentation at: http://localhost:8000/docs")
    print("\n" + "="*50)
    
    # Change to backend directory
    os.chdir("backend")
    
    # Start the server
    subprocess.run([
        sys.executable, "-m", "uvicorn", 
        "src.api.main:app", 
        "--host", "0.0.0.0", 
        "--port", "8000", 
        "--reload"
    ])

if __name__ == "__main__":
    try:
        install_requirements()
        start_backend()
    except KeyboardInterrupt:
        print("\n👋 Backend server stopped")
    except Exception as e:
        print(f"❌ Error starting backend: {e}")
        sys.exit(1)
