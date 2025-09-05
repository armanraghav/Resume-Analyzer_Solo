Write-Host "🚀 Starting Resume Analyzer Frontend..." -ForegroundColor Green
Write-Host "📍 Frontend will be available at: http://localhost:8080 (or 8081 if 8080 is busy)" -ForegroundColor Cyan
Write-Host "🔧 Backend should be running at: http://localhost:8000" -ForegroundColor Cyan
Write-Host ""

Set-Location frontend
npm run dev
