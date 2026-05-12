# BCT Hack Task A — Naija Review Generator 🇳🇬

LLM-powered Nigerian user simulator that generates authentic product reviews for the **DSN × BCT LLM Agent Hackathon — Task A (User Modeling)**.

---

## Quick Start with Docker Compose

```bash
# 1. Copy and fill in your env file
cp backend/.env.example backend/.env

# 2. Add your API key (e.g. GROQ_API_KEY=gsk_...)

# 3. Start everything
docker compose up --build
```

- Frontend → http://localhost:3000
- Backend API → http://localhost:8000
- API Docs → http://localhost:8000/docs

---

## Run Locally (without Docker)

### Backend

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env   # then edit .env with your keys

uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev   # runs on http://localhost:3000
```

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `LLM_PROVIDER` | `groq` \| `openai` \| `ollama` | `groq` |
| `GROQ_API_KEY` | Groq API key | — |
| `OPENAI_API_KEY` | OpenAI API key | — |
| `GROQ_MODEL` | Groq model name | `llama3-70b-8192` |
| `OPENAI_MODEL` | OpenAI model name | `gpt-4o` |
| `OLLAMA_MODEL` | Ollama model name | `llama3` |
| `OLLAMA_BASE_URL` | Ollama server URL | `http://localhost:11434` |
| `LOG_LEVEL` | Logging level | `INFO` |

---

## Switching LLM Provider

Edit `backend/.env`:

```env
# Use Groq (fastest, free tier available)
LLM_PROVIDER=groq
GROQ_API_KEY=gsk_your_key_here

# Use OpenAI
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-your_key_here

# Use Ollama (fully local, no API key needed)
LLM_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3
```

---

## API Reference

### `POST /api/generate-review`

**Request:**
```json
{
  "user_persona": "Tunde, 28, Lagos Island. Tech bro. Very picky.",
  "item_name": "Bluetooth Earbuds",
  "item_category": "Electronics",
  "item_description": "Wireless earbuds with 6hr battery, noise cancellation.",
  "price": "₦12,500"
}
```

**Response:**
```json
{
  "rating": 3.5,
  "review_text": "Omo, the earbuds no bad sha but 6 hours battery?...",
  "reasoning": "Tunde is picky about gadgets. 6hr battery is below standard..."
}
```

### `GET /health`
Returns `{ "status": "ok" }`.

---

## Project Structure

```
bct-hack-task-a/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app + CORS
│   │   ├── core/            # Config + logging
│   │   ├── schemas/         # Pydantic request/response models
│   │   ├── prompts/         # System prompt + few-shot examples
│   │   ├── agents/          # ReviewAgent (LLM orchestration)
│   │   ├── utils/           # LLM factory (Groq/OpenAI/Ollama)
│   │   └── api/             # FastAPI route handlers
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── components/      # StarRating, ReviewCard, ReviewForm
│       ├── pages/           # HomePage
│       └── lib/api.ts       # Axios API client
└── docker-compose.yml
```
