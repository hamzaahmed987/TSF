@echo off
set PORT=8000
set BACKEND_URL=http://localhost:3001
set JWT_SECRET=change-me-in-production-strong-secret-required
set AI_MODEL=gpt-4o-mini
set ENV=development
set LOG_LEVEL=INFO
set CHAT_RATE_LIMIT_PER_MIN=30
set CHAT_RATE_LIMIT_PER_DAY=500
set ALLOWED_ORIGINS=["http://localhost:3000","http://localhost:3001","https://tarannumsaeedfoundation.org"]
set AI_API_BASE=https://openrouter.ai/api/v1

cd /d "C:\Users\Supreme_Traders\Desktop\sir najam project\TSF\tsf-ai"
python -m uvicorn src.main:app --host 127.0.0.1 --port %PORT%