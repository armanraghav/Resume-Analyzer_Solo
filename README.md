# Resume Analyzer

An AI-powered resume analysis tool that matches resumes against job descriptions and provides insights and scoring.

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### 1. Start the Backend
```bash
# Install Python dependencies
cd backend
pip install -r requirements.txt

# Start the backend server
python ../start_backend.py
```

The backend will be available at: http://localhost:8000

### 2. Start the Frontend
```bash
# Install Node.js dependencies
cd frontend
npm install

# Start the frontend development server
npm run dev
```

The frontend will be available at: http://localhost:8080

## 🔧 CORS Configuration

The backend is configured to allow requests from:
- `http://localhost:8080`
- `http://127.0.0.1:8080`
- `http://localhost:8081`
- `http://127.0.0.1:8081`

If you're still experiencing CORS issues:

1. **Check the ports**: Make sure frontend is running on port 8080 and backend on port 8000
2. **Verify CORS settings**: Check `backend/src/api/main.py` lines 18-25
3. **Clear browser cache**: Hard refresh (Ctrl+F5) or clear browser cache
4. **Check browser console**: Look for CORS error messages

## 🐛 Common Issues & Solutions

### CORS Error
**Error**: `Access to fetch at 'http://localhost:8000/analyze' from origin 'http://localhost:8080' has been blocked by CORS policy`

**Solution**: 
- ✅ **Fixed**: Backend CORS now allows port 8080
- Restart both frontend and backend servers
- Check browser console for detailed error messages

### Backend Connection Error
**Error**: `Failed to fetch` or `Connection refused`

**Solutions**:
1. Ensure backend is running: `python start_backend.py`
2. Check if port 8000 is available: `netstat -an | findstr :8000`
3. Try accessing: http://localhost:8000/docs

### Frontend Build Error
**Error**: `Module not found` or `Import error`

**Solutions**:
1. Install dependencies: `cd frontend && npm install`
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Check Node.js version: `node --version`

### Python Import Error
**Error**: `ModuleNotFoundError: No module named 'fastapi'`

**Solutions**:
1. Install requirements: `pip install -r backend/requirements.txt`
2. Use virtual environment: `python -m venv venv && source venv/bin/activate`
3. Check Python version: `python --version`

## 📁 Project Structure

```
resume-analyzer/
├── backend/
│   ├── src/
│   │   ├── api/main.py          # FastAPI server with CORS config
│   │   ├── parsers/             # Resume and JD parsing
│   │   ├── scoring/             # Resume scoring logic
│   │   ├── llm/                 # AI analysis
│   │   └── embeddings/          # Semantic matching
│   └── requirements.txt         # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   └── pages/              # Page components
│   ├── vite.config.ts          # Vite config (port 8080)
│   └── package.json            # Node.js dependencies
├── start_backend.py            # Backend startup script
├── start_frontend.bat          # Windows frontend script
└── start_frontend.ps1          # PowerShell frontend script
```

## 🔍 Debugging Steps

1. **Check Backend Status**:
   ```bash
   curl http://localhost:8000/docs
   ```

2. **Check Frontend Status**:
   ```bash
   curl http://localhost:8080
   ```

3. **Monitor Network Requests**:
   - Open browser DevTools (F12)
   - Go to Network tab
   - Try submitting a resume analysis
   - Check for failed requests

4. **Check Server Logs**:
   - Backend: Look for FastAPI logs in terminal
   - Frontend: Check browser console for errors

## 🛠️ Development

### Backend Development
```bash
cd backend
python -m uvicorn src.api.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development
```bash
cd frontend
npm run dev
```

### API Testing
Visit http://localhost:8000/docs for interactive API documentation.

## 📝 Environment Variables

Create a `.env` file in the backend directory for API keys:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📄 Contact me via LinkedIN
www.linkedin.com/in/armanraghavwork
