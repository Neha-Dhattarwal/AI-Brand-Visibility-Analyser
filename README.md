# AI Brand Visibility Analyzer

An intelligent AI agent that monitors brand visibility across major AI platforms and search engines. The system generates relevant prompts, analyzes brand mentions in AI responses, tracks competitor performance, and provides actionable visibility insights.

## Features

- **Automated Prompt Generation**: Generates 20-30 industry-specific prompts based on brand category
- **Multi-Platform Analysis**: Analyzes brand visibility across ChatGPT, Gemini, Perplexity, and Copilot
- **Competitor Tracking**: Compares brand visibility against key competitors
- **Visibility Scoring**: Provides overall brand presence score with actionable insights
- **Modern UI**: Beautiful, responsive dashboard with charts and visualizations

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS, Recharts
- **Backend**: Node.js, Express
- **AI Integrations**: OpenAI (ChatGPT), Google Gemini, Perplexity, Microsoft Copilot

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- API keys for AI platforms (optional for prototype - uses mock data)

### Quick Setup

**Option 1: Using Setup Script (Recommended)**
```bash
git clone <repository-url>
cd raplit
chmod +x scripts/setup.sh
./scripts/setup.sh
npm run dev:all
```

**Option 2: Manual Setup**

1. Clone the repository:
```bash
git clone <repository-url>
cd raplit
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional for prototype):
```bash
cp env.example .env
# Edit .env and add your API keys (optional - prototype uses mock data)
```

4. Start the development servers:
```bash
npm run dev:all
```

This will start:
- Frontend on http://localhost:3000
- Backend API on http://localhost:3001

### Usage

1. Open http://localhost:3000 in your browser
2. Enter your brand name and industry
3. Add competitors (optional)
4. Click "Analyze Brand Visibility"
5. View results including:
   - Overall visibility score
   - Generated prompts
   - Platform-specific analysis
   - Competitor comparison
   - Actionable insights

## Project Structure

```
raplit/
├── app/                    # Next.js app directory
│   ├── components/         # React components
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── server/                 # Backend server
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   └── index.js           # Server entry point
├── package.json           # Dependencies
└── README.md             # This file
```

## API Endpoints

### POST /api/analyze

Analyzes brand visibility across AI platforms.

**Request Body:**
```json
{
  "brandName": "PolicyBazaar",
  "industry": "Insurance comparison platform",
  "competitors": ["Bajaj Allianz", "HDFC ERGO"]
}
```

**Response:**
```json
{
  "brandName": "PolicyBazaar",
  "industry": "Insurance comparison platform",
  "prompts": [...],
  "chatgpt": { "mentions": 7, "avgRank": 2.5 },
  "gemini": { "mentions": 5, "avgRank": 3.2 },
  "perplexity": { "mentions": 6, "avgRank": 2.8 },
  "copilot": { "mentions": 4, "avgRank": 3.5 },
  "overallScore": 67,
  "insights": [...],
  "competitorAnalysis": {...}
}
```

## Production Deployment

For production deployment:

1. Set up environment variables on your hosting platform
2. Build the frontend: `npm run build`
3. Deploy backend to a Node.js hosting service (Heroku, Railway, etc.)
4. Deploy frontend to Vercel, Netlify, or similar

## Notes

### Prototype Mode
- **The current implementation uses realistic mock data** for AI platform responses to demonstrate functionality
- Mock data simulates realistic mention rates (55-70% across platforms) and ranking positions
- This allows the prototype to work immediately without requiring API keys

### Production Mode
To use real AI platform APIs in production:
1. Uncomment the API integration code in `server/services/aiPlatformAnalyzer.js`
2. Add your API keys to the `.env` file:
   - `OPENAI_API_KEY` for ChatGPT
   - `GEMINI_API_KEY` for Google Gemini
   - Additional keys for Perplexity and Copilot APIs
3. Update the query functions to use actual API calls instead of mock responses

### Performance
- Currently analyzes 15 prompts per platform for faster response times
- In production, increase to analyze all 25-30 generated prompts
- Add rate limiting and caching for production use

## License

MIT

