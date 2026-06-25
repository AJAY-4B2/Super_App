# ⚡ The Super App

A multi-feature React dashboard application combining weather, news, notes, timers, and entertainment discovery in a single personalized interface.

## 🚀 Live Demo

Deploy on Vercel or Netlify — see Deployment section below.

## ✨ Features

- **Authentication & Registration** — Multi-field validated form (Name, Username, Email, Mobile)
- **Category Selection** — Choose 3+ entertainment genres to personalize your dashboard
- **Super Dashboard**
  - 👤 User Profile Widget
  - 🌤️ Live Weather Widget (OpenWeatherMap, geolocation-aware)
  - 📰 News Feed with auto-rotation every 2 seconds (NewsAPI)
  - ⏱️ Countdown Timer with presets, pause/resume/reset
  - 📝 Notes with localStorage persistence
- **Entertainment Discovery** — Movie cards by category (OMDB API) with hover animations and detail modals
- **Route Protection** — Users can't skip steps
- **Responsive Design** — Works on mobile, tablet, and desktop

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | Core UI framework |
| React Router DOM v6 | Client-side routing |
| Zustand | Global state management |
| Axios | HTTP requests |
| Custom CSS | All styling from scratch (no UI libraries) |

## 📁 Project Structure

```
super-app/
├── src/
│   ├── components/
│   │   ├── UserProfileWidget.jsx
│   │   ├── WeatherWidget.jsx
│   │   ├── NewsWidget.jsx
│   │   ├── TimerWidget.jsx
│   │   ├── NotesWidget.jsx
│   │   ├── MovieCard.jsx
│   │   └── MovieModal.jsx
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   └── Movies.jsx
│   ├── services/
│   │   └── apiServices.js
│   ├── store/
│   │   └── useStore.js
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── package.json
```

## ⚙️ Setup & Installation

### 1. Clone / Extract the project
```bash
cd super-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure API keys
Copy `.env.example` to `.env` and fill in your API keys:
```bash
cp .env.example .env
```

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key
VITE_NEWS_API_KEY=your_newsapi_key
VITE_MOVIE_API_KEY=your_omdb_api_key
```

**Get free API keys:**
- Weather: https://openweathermap.org/api
- News: https://newsapi.org/register
- Movies: https://www.omdbapi.com/apikey.aspx

### 4. Run development server
```bash
npm run dev
```
Open http://localhost:5173

### 5. Build for production
```bash
npm run build
```

## 🌐 Deployment

### Vercel
```bash
npm install -g vercel
vercel --prod
```
Add environment variables in Vercel Dashboard → Settings → Environment Variables.

### Netlify
```bash
npm run build
# Drag and drop the `dist/` folder to Netlify
```

## 🔑 API Notes

- **Weather**: The app attempts geolocation first, falls back to Hyderabad.
- **News**: If API key is not set, placeholder news articles are shown.
- **Movies**: Results are fetched per selected category using OMDB's search endpoint.

## 📸 Screen Recording

Include a 3–5 minute walkthrough covering:
1. Registration form and validation
2. Category selection (minimum 3)
3. Dashboard widgets (weather, news auto-rotation, timer, notes)
4. Movie discovery page with hover effects and modal

---

Made with ⚡ for the Mark Anthony Frontend Challenge
