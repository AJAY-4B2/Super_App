import React, { useState, useEffect, useRef } from "react";
import { fetchTopHeadlines } from "../services/apiServices";
import "./NewsWidget.css";

const FALLBACK_NEWS = [
  { title: "Technology leaders gather for global AI summit", description: "Representatives from major tech companies discussed the future of artificial intelligence regulation.", url: "#", urlToImage: null, source: { name: "Tech Daily" } },
  { title: "Renewable energy breaks new records in 2025", description: "Solar and wind power now account for over 40% of global electricity generation.", url: "#", urlToImage: null, source: { name: "Energy Report" } },
  { title: "Space exploration enters new era with lunar missions", description: "Multiple countries announce plans for permanent lunar presence by 2030.", url: "#", urlToImage: null, source: { name: "Space News" } },
  { title: "Global markets show signs of sustained recovery", description: "Economic indicators point to strong growth across emerging markets this quarter.", url: "#", urlToImage: null, source: { name: "Finance Today" } },
  { title: "Breakthrough in quantum computing announced", description: "Researchers achieve new milestone in quantum error correction, bringing practical quantum computers closer.", url: "#", urlToImage: null, source: { name: "Science Weekly" } },
];

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data, error } = await fetchTopHeadlines("general");
      if (!error && data && data.length > 0) {
        setArticles(data);
      } else {
        setArticles(FALLBACK_NEWS);
      }
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (articles.length === 0 || paused) return;
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, 2000);
    return () => clearInterval(intervalRef.current);
  }, [articles, paused]);

  const goTo = (i) => {
    setCurrentIndex(i);
    clearInterval(intervalRef.current);
  };

  if (loading) {
    return (
      <div className="card nw">
        <p className="widget-label">News Feed</p>
        <div className="nw-loading"><div className="spinner" /></div>
      </div>
    );
  }

  const article = articles[currentIndex] || {};

  return (
    <div className="card nw" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="nw-header">
        <div>
          <p className="widget-label">News Feed</p>
          <p className="nw-source">{article.source?.name || "News"}</p>
        </div>
        <div className="nw-count">
          {currentIndex + 1} / {articles.length}
        </div>
      </div>

      <div className="nw-body">
        {article.urlToImage && (
          <div className="nw-image-wrap">
            <img src={article.urlToImage} alt="" className="nw-image" onError={(e) => e.target.style.display = "none"} />
          </div>
        )}
        <h3 className="nw-title">{article.title}</h3>
        {article.description && (
          <p className="nw-desc">{article.description}</p>
        )}
        {article.url && article.url !== "#" && (
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="nw-link">
            Read full story →
          </a>
        )}
      </div>

      {/* Progress bar */}
      {!paused && (
        <div className="nw-progress">
          <div className="nw-progress-fill" key={currentIndex} />
        </div>
      )}

      {/* Dots */}
      <div className="nw-dots">
        {articles.slice(0, 10).map((_, i) => (
          <button
            key={i}
            className={`nw-dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Article ${i + 1}`}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="nw-controls">
        <button className="btn btn-ghost nw-ctrl" onClick={() => goTo((currentIndex - 1 + articles.length) % articles.length)}>← Prev</button>
        <button className="btn btn-ghost nw-ctrl" onClick={() => setPaused((p) => !p)}>
          {paused ? "▶ Play" : "⏸ Pause"}
        </button>
        <button className="btn btn-ghost nw-ctrl" onClick={() => goTo((currentIndex + 1) % articles.length)}>Next →</button>
      </div>
    </div>
  );
};

export default NewsWidget;
