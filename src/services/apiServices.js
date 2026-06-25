import axios from "axios";

// ── API Keys ─────────────────────────────────────────────────────────────────
// Replace these with your own keys before deploying
export const API_KEYS = {
  weather: import.meta.env.VITE_WEATHER_API_KEY || "YOUR_OPENWEATHERMAP_API_KEY",
  news: import.meta.env.VITE_NEWS_API_KEY || "YOUR_NEWSAPI_KEY",
  movie: import.meta.env.VITE_MOVIE_API_KEY || "YOUR_OMDB_API_KEY",
};

// ── HTTP Clients ──────────────────────────────────────────────────────────────
const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com",
});

// ── Weather ───────────────────────────────────────────────────────────────────
export const fetchCurrentWeather = async (city = "Hyderabad") => {
  try {
    const response = await weatherClient.get(
      `/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEYS.weather}`
    );
    return { data: response.data, error: null };
  } catch (error) {
    console.error("Weather API error:", error);
    return { data: null, error: "Could not fetch weather data." };
  }
};

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await weatherClient.get(
      `/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEYS.weather}`
    );
    return { data: response.data, error: null };
  } catch (error) {
    console.error("Weather by coords error:", error);
    return { data: null, error: "Could not fetch weather for your location." };
  }
};

// ── News ──────────────────────────────────────────────────────────────────────
export const fetchTopHeadlines = async (category = "general") => {
  try {
    const response = await newsClient.get(
      `/top-headlines?category=${category}&language=en&pageSize=15&apiKey=${API_KEYS.news}`
    );
    const articles = (response.data.articles || []).filter(
      (a) => a.title && a.title !== "[Removed]"
    );
    return { data: articles, error: null };
  } catch (error) {
    console.error("News API error:", error);
    return { data: null, error: "Could not fetch news." };
  }
};

// ── Movies ────────────────────────────────────────────────────────────────────
export const searchMoviesByQuery = async (query) => {
  try {
    const response = await movieClient.get(
      `/?s=${encodeURIComponent(query)}&type=movie&apikey=${API_KEYS.movie}`
    );
    if (response.data.Response === "False") {
      return { data: [], error: null };
    }
    return { data: response.data.Search || [], error: null };
  } catch (error) {
    console.error("Movie search error:", error);
    return { data: [], error: "Could not fetch movies." };
  }
};

export const fetchMovieDetails = async (imdbID) => {
  try {
    const response = await movieClient.get(
      `/?i=${imdbID}&plot=full&apikey=${API_KEYS.movie}`
    );
    return { data: response.data, error: null };
  } catch (error) {
    console.error("Movie detail error:", error);
    return { data: null, error: "Could not fetch movie details." };
  }
};

// ── Category → Movie query map ─────────────────────────────────────────────
export const CATEGORY_QUERY_MAP = {
  Action: "action",
  Comedy: "comedy",
  Drama: "drama",
  Music: "music",
  Sports: "sports",
  Thriller: "thriller",
  Fantasy: "fantasy",
  Romance: "romance",
};
