import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import "./Categories.css";

const CATEGORIES = [
  { id: "Action", label: "Action", icon: "⚔️", desc: "High-octane thrill rides" },
  { id: "Comedy", label: "Comedy", icon: "😄", desc: "Laugh-out-loud entertainment" },
  { id: "Drama", label: "Drama", icon: "🎭", desc: "Compelling human stories" },
  { id: "Music", label: "Music", icon: "🎵", desc: "Rhythm and soul" },
  { id: "Sports", label: "Sports", icon: "🏆", desc: "The thrill of competition" },
  { id: "Thriller", label: "Thriller", icon: "🔪", desc: "Edge-of-your-seat suspense" },
  { id: "Fantasy", label: "Fantasy", icon: "🧙", desc: "Worlds beyond imagination" },
  { id: "Romance", label: "Romance", icon: "💖", desc: "Love stories that move you" },
];

const MIN_SELECTION = 3;

const Categories = () => {
  const { user, setCategories } = useStore();
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selected.length >= MIN_SELECTION) {
      setCategories(selected);
      navigate("/dashboard");
    }
  };

  const remaining = MIN_SELECTION - selected.length;

  return (
    <div className="categories-page page-enter">
      {/* Header */}
      <div className="cat-header">
        <div className="cat-logo">
          <span>⚡</span>
          <span className="logo-text">SuperApp</span>
        </div>
        <div className="cat-user-badge">
          <span className="cat-user-avatar">{user.name?.[0]?.toUpperCase() || "U"}</span>
          <span>{user.name}</span>
        </div>
      </div>

      {/* Title */}
      <div className="cat-title-block">
        <h1 className="cat-title">
          What are you<br />
          <span className="cat-title-accent">into?</span>
        </h1>
        <p className="cat-subtitle">
          Select at least <strong>{MIN_SELECTION}</strong> categories to personalize your dashboard.
        </p>
      </div>

      {/* Progress indicator */}
      <div className="cat-progress">
        <div className="cat-progress-bar">
          <div
            className="cat-progress-fill"
            style={{ width: `${Math.min((selected.length / MIN_SELECTION) * 100, 100)}%` }}
          />
        </div>
        <span className="cat-progress-label">
          {selected.length >= MIN_SELECTION
            ? `${selected.length} selected ✓`
            : `${remaining} more to go`}
        </span>
      </div>

      {/* Grid */}
      <div className="cat-grid">
        {CATEGORIES.map((cat) => {
          const isSelected = selected.includes(cat.id);
          return (
            <button
              key={cat.id}
              className={`cat-card ${isSelected ? "selected" : ""}`}
              onClick={() => toggle(cat.id)}
              type="button"
              aria-pressed={isSelected}
            >
              <div className="cat-card-icon">{cat.icon}</div>
              <div className="cat-card-label">{cat.label}</div>
              <div className="cat-card-desc">{cat.desc}</div>
              {isSelected && (
                <div className="cat-check">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3 3 6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="cat-footer">
        {selected.length > 0 && (
          <div className="cat-selected-chips">
            {selected.map((id) => (
              <span key={id} className="badge">{id}</span>
            ))}
          </div>
        )}
        <button
          className="btn btn-primary cat-continue"
          onClick={handleContinue}
          disabled={selected.length < MIN_SELECTION}
        >
          Continue to Dashboard
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Categories;
