
## Overview
A full-stack web application that analyzes brand visibility across major AI platforms (ChatGPT, Gemini, Perplexity, Copilot) by generating industry-specific prompts and tracking brand mentions and rankings.

## Key Features Implemented

### ✅ Frontend (Next.js + Tailwind CSS)
- **Brand Input Form**: Clean, modern form for brand name, industry, and competitors
- **Results Dashboard**: Comprehensive visualization with:
  - Overall visibility score (0-100) with animated progress bar
  - Generated prompts display (20-30 prompts)
  - Platform-specific analysis cards with mention rates and average rankings
  - Interactive charts (Bar charts for platform and competitor analysis)
  - Actionable insights and recommendations
- **Loading States**: Smooth loading spinner during analysis
- **Error Handling**: User-friendly error messages
- **Responsive Design**: Works on desktop and mobile devices

### ✅ Backend (Node.js + Express)
- **RESTful API**: `/api/analyze` endpoint for brand analysis
- **Prompt Generation**: Generates 20-30 industry-specific prompts covering:
  - Direct queries
  - Comparison queries
  - Recommendation requests
  - Question formats
  - Purchase intent queries
- **Multi-Platform Analysis**: Simulates analysis across 4 AI platforms
- **Brand Mention Extraction**: Advanced regex-based extraction with ranking detection
- **Visibility Scoring**: Calculates overall score based on mention rate and ranking position
- **Competitor Analysis**: Extracts competitor mentions from platform responses
- **Insights Generation**: Provides actionable recommendations

### ✅ Mock Data System
- Realistic mention rates (55-70% across platforms)
- Varied ranking positions (1-5)
- Platform-specific response patterns
- Competitor mention tracking

## Technical Architecture

```
Frontend (Next.js)# AI Brand Visibility Analyzer - Prototype Summary

├── app/
│   ├── page.js (Main page with state management)
│   ├── components/
│   │   ├── BrandInputForm.js (Input form)
│   │   ├── ResultsDashboard.js (Results visualization)
│   │   └── LoadingSpinner.js (Loading state)
│   └── globals.css (Tailwind + custom animations)

Backend (Express)
├── server/
│   ├── index.js (Express server)
│   ├── routes/
│   │   └── analyze.js (API route handler)
│   └── services/
│       ├── promptGenerator.js (Prompt generation logic)
│       ├── aiPlatformAnalyzer.js (Platform analysis + mock data)
│       └── visibilityScorer.js (Scoring + insights)
```

## Data Flow

1. **User Input** → Brand name, industry, competitors
2. **Prompt Generation** → 20-30 industry-specific prompts
3. **Platform Analysis** → Simulated queries to 4 AI platforms
4. **Mention Extraction** → Brand and competitor mentions with rankings
5. **Scoring** → Calculate visibility score (0-100)
6. **Insights** → Generate actionable recommendations
7. **Visualization** → Display results in dashboard

## UI/UX Highlights

- **Modern Gradient Design**: Blue to purple gradient background
- **Smooth Animations**: Fade-in effects and hover transitions
- **Interactive Charts**: Recharts library for data visualization
- **Color-Coded Metrics**: Visual indicators for scores and rankings
- **Responsive Layout**: Mobile-first design approach
- **Loading Feedback**: Clear loading states during analysis

## Mock Data Characteristics

- **ChatGPT**: 70% mention rate, ranks 1-3
- **Gemini**: 60% mention rate, ranks 1-4
- **Perplexity**: 65% mention rate, ranks 1-3
- **Copilot**: 55% mention rate, ranks 1-4

## Production Readiness

### Ready for Production:
- ✅ Full-stack architecture
- ✅ Error handling
- ✅ Responsive UI
- ✅ API structure
- ✅ Data processing logic

### Needs for Production:
- 🔄 Replace mock data with real API integrations
- 🔄 Add authentication/authorization
- 🔄 Implement rate limiting
- 🔄 Add database for storing results
- 🔄 Add caching layer
- 🔄 Enhanced error handling for API failures
- 🔄 Add user accounts and history

## Quick Start

```bash
# Install dependencies
npm install

# Start both frontend and backend
npm run dev:all

# Access application
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
```

## Sample Usage

1. Enter brand: "PolicyBazaar"
2. Enter industry: "Insurance comparison platform"
3. Add competitors: "Bajaj Allianz", "HDFC ERGO"
4. Click "Analyze Brand Visibility"
5. View comprehensive results dashboard

## Next Steps for Hackathon Demo

1. ✅ Working prototype with mock data
2. ✅ Beautiful UI/UX
3. ✅ Complete feature set
4. 📹 Record demo video (3 minutes max)
5. 📊 Create presentation slides
6. 🌐 Deploy to hosting (optional)

## Demo Script Suggestions

1. **Introduction** (30s): Problem statement - brands don't know their AI visibility
2. **Solution** (30s): Show the analyzer interface
3. **Demo** (90s): 
   - Enter brand and industry
   - Show prompt generation
   - Display results dashboard
   - Highlight insights
4. **Conclusion** (30s): Value proposition and next steps

