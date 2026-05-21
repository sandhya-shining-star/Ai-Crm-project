# AI-First CRM HCP Module

A Healthcare Professional CRM system with AI-powered interaction logging.

## Tech Stack
- Frontend: React + Redux + Vite
- Backend: Python + FastAPI
- AI Agent: LangGraph
- LLM: Groq (llama-3.3-70b-versatile)
- Database: SQLite (easily swappable to PostgreSQL)
- Font: Google Inter

## How to Run

### Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

### Frontend
cd frontend
npm install
npm run dev

## Environment Variables
Create backend/.env file:
GROQ_API_KEY=your_groq_key_here
DATABASE_URL=sqlite:///./crm.db

## Features
- Log HCP interactions via structured form
- Log via AI chat interface
- Auto-fill form from natural language
- 5 LangGraph tools: Log, Edit, Search HCP, Get Follow-ups, Sentiment Analysis
- Redux state management
- SQLite/PostgreSQL database storage# Ai-Crm-project
