import React, { useEffect } from "react";
import "./MovieModal.css";

const PLACEHOLDER = "https://via.placeholder.com/300x445/161d2e/4b5563?text=No+Poster";

const MovieModal = ({ movie, loading, onClose }) => {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const poster = (movie.Poster && movie.Poster !== "N/A") ? movie.Poster : PLACEHOLDER;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content mm">
        {/* Close button */}
        <button className="mm-close" onClick={onClose} aria-label="Close">✕</button>

        {loading ? (
          <div className="mm-loading">
            <div className="spinner" style={{ width: 40, height: 40 }} />
            <p>Loading movie details...</p>
          </div>
        ) : (
          <div className="mm-body">
            {/* Poster */}
            <div className="mm-poster-wrap">
              <img src={poster} alt={movie.Title} className="mm-poster" onError={(e) => e.target.src = PLACEHOLDER} />
            </div>

            {/* Info */}
            <div className="mm-info">
              <div className="mm-badges">
                {movie.Rated && movie.Rated !== "N/A" && <span className="badge">{movie.Rated}</span>}
                {movie.Year && <span className="badge">{movie.Year}</span>}
                {movie.Runtime && movie.Runtime !== "N/A" && <span className="badge">{movie.Runtime}</span>}
              </div>

              <h2 className="mm-title">{movie.Title}</h2>

              {movie.Genre && movie.Genre !== "N/A" && (
                <div className="mm-genre">
                  {movie.Genre.split(", ").map((g) => (
                    <span key={g} className="mm-genre-chip">{g}</span>
                  ))}
                </div>
              )}

              {movie.imdbRating && movie.imdbRating !== "N/A" && (
                <div className="mm-rating">
                  <span className="mm-star">⭐</span>
                  <span className="mm-rating-val">{movie.imdbRating}</span>
                  <span className="mm-rating-max">/10</span>
                  {movie.imdbVotes && movie.imdbVotes !== "N/A" && (
                    <span className="mm-votes">({movie.imdbVotes} votes)</span>
                  )}
                </div>
              )}

              {movie.Plot && movie.Plot !== "N/A" && (
                <div className="mm-section">
                  <h4 className="mm-section-title">Plot</h4>
                  <p className="mm-plot">{movie.Plot}</p>
                </div>
              )}

              <div className="mm-meta-grid">
                {[
                  { label: "Director", value: movie.Director },
                  { label: "Cast", value: movie.Actors },
                  { label: "Language", value: movie.Language },
                  { label: "Country", value: movie.Country },
                  { label: "Released", value: movie.Released },
                  { label: "Box Office", value: movie.BoxOffice },
                ].filter((m) => m.value && m.value !== "N/A").map((m) => (
                  <div className="mm-meta-item" key={m.label}>
                    <span className="mm-meta-label">{m.label}</span>
                    <span className="mm-meta-value">{m.value}</span>
                  </div>
                ))}
              </div>

              {movie.Ratings && movie.Ratings.length > 0 && (
                <div className="mm-section">
                  <h4 className="mm-section-title">Ratings</h4>
                  <div className="mm-ratings-list">
                    {movie.Ratings.map((r) => (
                      <div className="mm-rating-row" key={r.Source}>
                        <span className="mm-rating-source">{r.Source}</span>
                        <span className="mm-rating-value">{r.Value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
