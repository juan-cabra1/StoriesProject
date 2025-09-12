# 🚀 Interactive Story Generator

[![Python](https://img.shields.io/badge/python-3.13+-blue.svg)](https://www.python.org/downloads/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.116+-green.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-19.1+-blue.svg)](https://reactjs.org/)

A sophisticated **Choose Your Own Adventure** story generation system powered by AI, featuring a FastAPI backend with LangChain integration and a modern React frontend. The application generates dynamic, branching narratives with multiple decision paths and endings using advanced prompt engineering and structured data processing.

## ✨ Key Features

- **🤖 AI-Powered Story Generation**: Leverages LangChain + OpenAI for sophisticated narrative creation
- **🌳 Dynamic Branching Logic**: Complex tree structures with multiple paths and outcomes
- **⚡ Async Processing**: Background job system for non-blocking story generation
- **🎯 Session Management**: Cookie-based user sessions with story persistence
- **📱 Responsive UI**: Modern React interface with real-time status updates
- **🔄 Real-time Polling**: Live job status monitoring during story generation
- **🎨 Theme-based Generation**: Customizable story themes and genres
- **💾 Persistent Storage**: SQLite database with SQLAlchemy ORM
- **🚦 Production Ready**: CORS configuration, error handling, and structured logging

## 🛠 Tech Stack

### Backend
- **FastAPI** - Modern async web framework with automatic API documentation
- **LangChain** - LLM application framework for advanced AI workflows
- **OpenAI API** - GPT model integration via OpenRouter
- **SQLAlchemy** - Powerful Python SQL toolkit and ORM
- **Pydantic** - Data validation and serialization using Python type annotations
- **SQLite** - Lightweight, serverless database engine
- **uvicorn** - Lightning-fast ASGI server implementation

### Frontend
- **React 19.1** - Latest React with modern hooks and concurrent features
- **Vite** - Next-generation frontend build tool with HMR
- **React Router DOM** - Declarative routing for React applications
- **Axios** - Promise-based HTTP client with request/response interceptors
- **Modern CSS** - Responsive design with CSS custom properties

### Development & Tooling
- **ESLint** - Static code analysis and linting
- **uv** - Ultra-fast Python package manager
- **CORS Middleware** - Cross-origin request handling
- **Environment Configuration** - Secure credential management

## 🏗 Architecture Overview

The application follows a **microservices-inspired architecture** with clear separation of concerns:

```
┌─────────────────┐    HTTP/REST API    ┌─────────────────┐
│   React SPA     │ ────────────────── │   FastAPI       │
│                 │                     │                 │
│ • StoryGame     │                     │ • Story Router  │
│ • StoryLoader   │                     │ • Job Router    │
│ • ThemeInput    │                     │ • Async Tasks   │
└─────────────────┘                     └─────────────────┘
                                                 │
                                                 │ SQLAlchemy ORM
                                                 ▼
                                        ┌─────────────────┐
                                        │   SQLite DB     │
                                        │                 │
                                        │ • stories       │
                                        │ • story_nodes   │
                                        │ • story_jobs    │
                                        └─────────────────┘
                                                 ▲
                                                 │ LangChain
                                        ┌─────────────────┐
                                        │   AI Service    │
                                        │                 │
                                        │ • OpenAI API    │
                                        │ • Prompt Eng.   │
                                        │ • Structured    │
                                        │   Output        │
                                        └─────────────────┘
```

### Key Design Patterns

1. **Repository Pattern**: Database access abstraction through SQLAlchemy models
2. **Factory Pattern**: LLM service instantiation with configuration management
3. **Observer Pattern**: Real-time job status monitoring via polling
4. **Command Pattern**: Async background task processing
5. **MVC Architecture**: Clear separation of models, views, and controllers

## 📁 Project Structure

```
StoriesProject/
├── backend/                    # FastAPI application
│   ├── core/                   # Core business logic
│   │   ├── config.py          # Configuration management
│   │   ├── models.py          # Pydantic models for LLM I/O
│   │   ├── prompts.py         # AI prompt engineering
│   │   └── story_generator.py # Main story generation logic
│   ├── db/                    # Database layer
│   │   └── database.py        # SQLAlchemy setup and connection
│   ├── models/                # SQLAlchemy ORM models
│   │   ├── story.py           # Story and StoryNode entities
│   │   └── job.py             # Background job tracking
│   ├── routers/               # API route handlers
│   │   ├── story.py           # Story CRUD operations
│   │   └── job.py             # Job status monitoring
│   ├── schemas/               # Request/response schemas
│   │   ├── story.py           # Story-related DTOs
│   │   └── job.py             # Job-related DTOs
│   ├── main.py                # FastAPI application entry point
│   └── pyproject.toml         # Python dependencies and metadata
├── frontend/                  # React application
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   ├── StoryGame.jsx      # Interactive story player
│   │   │   ├── StoryGenerator.jsx # Story creation interface
│   │   │   ├── StoryLoader.jsx    # Async story loading
│   │   │   ├── ThemeInput.jsx     # Theme input form
│   │   │   └── LoadingStatus.jsx  # Loading state component
│   │   ├── App.jsx            # Main application component
│   │   ├── main.jsx           # React application entry point
│   │   └── util.js            # API configuration and utilities
│   ├── package.json           # Node.js dependencies
│   └── vite.config.js         # Vite build configuration
├── CLAUDE.md                  # Development guidelines and context
└── README.md                  # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- **Python 3.13+** (required for latest async features)
- **Node.js 18+** and npm/yarn
- **Git** for version control

### Backend Setup

```bash
# Clone the repository
git clone <repository-url>
cd StoriesProject/backend

# Install uv (ultra-fast Python package manager)
pip install uv

# Create virtual environment and install dependencies
uv venv
# Windows
.venv\Scripts\activate
# Linux/Mac
source .venv/bin/activate

uv pip install -e .
```

### Environment Configuration

Create `backend/.env`:

```env
# Database Configuration
DATABASE_URL=sqlite:///./database.db

# API Configuration
API_PREFIX=/api
DEBUG=True
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

# AI Service Configuration
OPEN_AI_KEY=your_openai_key_here
```

### Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Running the Application

```bash
# Terminal 1: Start backend server
cd backend
python main.py
# Server runs on http://localhost:8000

# Terminal 2: Start frontend development server
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
```

## 📚 API Documentation

### Story Endpoints

#### Create New Story
```http
POST /api/story/create
Content-Type: application/json

{
  "theme": "space exploration"
}
```

**Response:**
```json
{
  "job_id": "uuid-string",
  "status": "pending",
  "created_at": "2024-01-01T00:00:00",
  "story_id": null,
  "completed_at": null,
  "error": null
}
```

#### Get Complete Story
```http
GET /api/story/{story_id}/complete
```

**Response:**
```json
{
  "id": 1,
  "title": "Galactic Adventure",
  "session_id": "session-uuid",
  "created_at": "2024-01-01T00:00:00",
  "root_node": {
    "id": 1,
    "content": "You are a space explorer...",
    "is_ending": false,
    "is_winning": false,
    "options": [
      {
        "text": "Explore the alien ship",
        "node_id": 2
      }
    ]
  },
  "all_nodes": {
    "1": { /* root node */ },
    "2": { /* child nodes */ }
  }
}
```

### Job Endpoints

#### Check Job Status
```http
GET /api/job/{job_id}
```

**Response:**
```json
{
  "job_id": "uuid-string",
  "status": "completed|processing|failed",
  "story_id": 1,
  "error": null,
  "completed_at": "2024-01-01T00:00:00"
}
```

## 💻 Usage Examples

### Creating a Story

```javascript
// Frontend: Submit theme
const response = await axios.post('/api/story/create', {
  theme: 'medieval fantasy'
});

// Poll job status
const jobStatus = await axios.get(`/api/job/${response.data.job_id}`);

// Navigate to completed story
if (jobStatus.data.status === 'completed') {
  navigate(`/story/${jobStatus.data.story_id}`);
}
```

### Playing a Story

```javascript
// Load story data
const story = await axios.get(`/api/story/${storyId}/complete`);

// Navigate through story nodes
const currentNode = story.data.all_nodes[nodeId];
const nextNodeId = currentNode.options[0].node_id;
```

## 🏃‍♂️ Development

### Running Tests
```bash
# Backend tests (when implemented)
cd backend
pytest

# Frontend linting
cd frontend
npm run lint
```

### Building for Production
```bash
# Frontend build
cd frontend
npm run build

# Backend deployment
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## 🚀 Deployment

### Docker Deployment (Example)

```dockerfile
# Backend Dockerfile
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Environment Variables for Production
```env
DATABASE_URL=postgresql://user:pass@localhost/stories_db
DEBUG=False
ALLOWED_ORIGINS=https://yourdomain.com
OPEN_AI_KEY=production_key
```

## ⚡ Performance & Scalability

### Implemented Optimizations

1. **Async Processing**: Background job system prevents UI blocking during AI generation
2. **Database Indexing**: Strategic indexes on `session_id`, `story_id`, and `job_id`
3. **Connection Pooling**: SQLAlchemy handles connection lifecycle efficiently
4. **Structured Data**: JSON column for flexible options storage
5. **Frontend Optimization**: React 19 with Vite for fast development and builds

### Scalability Considerations

- **Database**: Easy migration from SQLite to PostgreSQL for production
- **Caching**: Redis integration for session and story caching
- **Load Balancing**: Stateless API design enables horizontal scaling
- **AI Service**: OpenRouter provides scalable LLM access
- **CDN**: Static asset optimization for global distribution

## 🛡 Security & Best Practices

### Implemented Security Measures

1. **Environment Variables**: Secure credential management
2. **CORS Configuration**: Controlled cross-origin requests
3. **Input Validation**: Pydantic schemas for data validation
4. **Session Management**: Cookie-based sessions with HttpOnly flags
5. **Error Handling**: Structured error responses without data leakage

### Code Quality Practices

- **Type Hints**: Comprehensive typing throughout Python codebase
- **Pydantic Models**: Runtime validation and serialization
- **ESLint Configuration**: Consistent JavaScript/React code standards
- **Modular Architecture**: Clear separation of concerns
- **Documentation**: Comprehensive inline and API documentation

## 🧠 Challenges & Solutions

### AI Integration Complexity
**Challenge**: Managing complex nested story structures with LLM responses
**Solution**: Implemented recursive tree processing with Pydantic models for strict validation

### Async State Management  
**Challenge**: Coordinating background job processing with real-time UI updates
**Solution**: Polling-based status monitoring with automatic navigation on completion

### Data Structure Transformation
**Challenge**: Converting between LLM output format and database/API schemas
**Solution**: Multi-layer data transformation with clear model boundaries

### Frontend State Complexity
**Challenge**: Managing story navigation state across multiple components  
**Solution**: Component composition with props drilling and centralized state management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- **OpenAI** for providing the GPT models
- **FastAPI** team for the excellent framework
- **LangChain** for AI application development tools
- **React** team for the powerful frontend framework

---

