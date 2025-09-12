# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a "Choose Your Own Adventure" story generation API built with FastAPI and integrated with AI (OpenAI/LangChain). The application generates branching interactive stories with multiple decision paths and endings.

## Architecture

### Backend Structure
- **FastAPI Application**: Main API server in `backend/main.py`
- **Database**: SQLite with SQLAlchemy ORM
- **AI Integration**: LangChain with OpenAI for story generation
- **Async Processing**: Background tasks for story generation
- **Session Management**: Cookie-based user sessions

### Core Components

1. **Models** (`backend/models/`):
   - `Story`: Main story entity with title and session tracking
   - `StoryNode`: Individual story segments with content and branching options
   - `StoryJob`: Async job tracking for story generation

2. **Story Generation** (`backend/core/story_generator.py`):
   - Uses LangChain + OpenAI for AI story generation
   - Processes nested story structures with multiple choice options
   - Handles recursive story node creation

3. **API Routes** (`backend/routers/`):
   - `story.py`: Story creation and retrieval endpoints
   - `job.py`: Job status tracking for async story generation

4. **Database** (`backend/db/database.py`):
   - SQLAlchemy setup with SQLite
   - Session management and table creation

## Development Commands

### Environment Setup
```bash
cd backend
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On Linux/Mac:
source .venv/bin/activate

# Install dependencies
pip install -e .
```

### Running the Application
```bash
cd backend
python main.py
# Or using uvicorn directly:
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Environment Configuration
Create `backend/.env` file with:
```
DATABASE_URL=sqlite:///./database.db
API_PREFIX=/api
DEBUG=True
ALLOWED_ORIGINS=https://localhost:3000,https://localhost:5173
OPEN_AI_KEY=your_openai_key_here
```

## Database

- **Type**: SQLite (configured in .env)
- **ORM**: SQLAlchemy with declarative models
- **Tables**: `stories`, `story_nodes`, `story_jobs`
- **Auto-creation**: Tables are created automatically on startup via `create_tables()`

## AI Integration

- **Framework**: LangChain with OpenAI
- **Model**: Currently using DeepSeek chat model (`openai/gpt-oss-120b:free`)
- **Output**: Structured JSON responses parsed into Pydantic models
- **Prompts**: Defined in `backend/core/prompts.py`

## API Endpoints

- `POST /api/story/create`: Create new story (async via background task)
- `GET /api/story/{story_id}/complete`: Retrieve complete story tree
- Job management endpoints for tracking async story generation

## Development Notes

- Python 3.13+ required (specified in pyproject.toml)
- Uses pydantic for data validation and serialization
- CORS enabled for frontend integration (React planned)
- Session management via HTTP cookies
- Background task processing for AI story generation
- Structured error handling with proper HTTP status codes

## Known Issues

- `build_complete_story_tree()` function in `story.py:90` is not implemented
- Missing frontend implementation (React planned)
- Story node processing has some variable reference issues that need fixing

## Testing

No test framework is currently configured. Consider adding pytest for testing story generation and API endpoints.