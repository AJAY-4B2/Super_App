import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { searchMoviesByQuery, fetchMovieDetails, CATEGORY_QUERY_MAP } from "../services/apiServices";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import "./Movies.css";

const Movies = () => {
  const { user, categories } = useStore();
  const navigate = useNavigate();
  const [moviesByCategory, setMoviesByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const results = {};
      await Promise.all(
        categories.map(async (cat) => {
          const query = CATEGORY_QUERY_MAP[cat] || cat.toLowerCase();
          const { data } = await searchMoviesByQuery(query);
          if (data && data.length > 0) {
            results[cat] = data.slice(0, 10);
          }
        })
      );
      setMoviesByCategory(results);
      setLoading(false);
    };
    fetchAll();
  }, [categories]);

  const handleMovieClick = async (movie) => {
    setSelectedMovie({ ...movie, loading: true });
    setModalLoading(true);
    const { data } = await fetchMovieDetails(movie.imdbID);
    if (data) {
      setSelectedMovie(data);
    }
    setModalLoading(false);
  };

  const closeModal = () => setSelectedMovie(null);

  const allCategories = ["All", ...categories];
  const visibleCategories =
    activeCategory === "All"
      ? Object.entries(moviesByCategory)
      : Object.entries(moviesByCategory).filter(([cat]) => cat === activeCategory);

  return (
    <div className="movies-page page-enter">
      {/* Nav */}
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <div className="dash-logo">
            <span>⚡</span>
            <span>SuperApp</span>
          </div>
          <div className="dash-nav-links">
            <button className="btn btn-ghost nav-link" onClick={() => navigate("/dashboard")}>Dashboard</button>
            <button className="btn btn-ghost nav-link active" onClick={() => navigate("/movies")}>🎬 Movies</button>
          </div>
          <div className="dash-nav-right">
            <div className="nav-avatar">{user.name?.[0]?.toUpperCase()}</div>
          </div>
        </div>
      </nav>

      <main className="movies-main">
        <div className="movies-header">
          <h1 className="movies-title">
            Entertainment <span className="movies-title-accent">Discovery</span>
          </h1>
          <p className="movies-subtitle">Movies curated for your tastes</p>
        </div>

        {/* Category Filter */}
        <div className="movies-filter">
          {allCategories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="movies-loading">
            <div className="spinner" style={{ width: 48, height: 48 }} />
            <p>Fetching movies for your tastes...</p>
          </div>
        ) : visibleCategories.length === 0 ? (
          <div className="movies-empty">
            <p>🎬 No movies found. Add an OMDB API key in your .env file to see results.</p>
          </div>
        ) : (
          <div className="movies-sections">
            {visibleCategories.map(([cat, movies]) => (
              <section key={cat} className="movies-section">
                <div className="section-header">
                  <h2 className="section-title">{cat}</h2>
                  <span className="section-count">{movies.length} movies</span>
                </div>
                <div className="movies-row">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      onClick={() => handleMovieClick(movie)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          loading={modalLoading}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default Movies;
