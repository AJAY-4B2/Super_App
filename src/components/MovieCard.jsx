import React, { useState } from "react";
import "./MovieCard.css";

const PLACEHOLDER = "https://via.placeholder.com/300x445/161d2e/4b5563?text=No+Poster";

const MovieCard = ({ movie, onClick }) => {
  const [imgError, setImgError] = useState(false);
  const poster = (!imgError && movie.Poster && movie.Poster !== "N/A") ? movie.Poster : PLACEHOLDER;

  return (
    <div className="movie-card" onClick={onClick} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}>
      <div className="movie-card-img-wrap">
        <img
          src={poster}
          alt={movie.Title}
          className="movie-card-img"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        <div className="movie-card-overlay">
          <span className="movie-card-play">▶</span>
          <span className="movie-card-view">View Details</span>
        </div>
      </div>
      <div className="movie-card-info">
        <p className="movie-card-title">{movie.Title}</p>
        <p className="movie-card-year">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
