import React from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import UserProfileWidget from "../components/UserProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, categories, resetStore } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    resetStore();
    navigate("/");
  };

  return (
    <div className="dashboard-page page-enter">
      {/* Navbar */}
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <div className="dash-logo">
            <span>⚡</span>
            <span>SuperApp</span>
          </div>
          <div className="dash-nav-links">
            <button className="btn btn-ghost nav-link active" onClick={() => navigate("/dashboard")}>Dashboard</button>
            <button className="btn btn-ghost nav-link" onClick={() => navigate("/movies")}>🎬 Movies</button>
          </div>
          <div className="dash-nav-right">
            <div className="nav-avatar">{user.name?.[0]?.toUpperCase()}</div>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="dash-main">
        <div className="dash-greeting">
          <h1>Good {getGreeting()}, <span className="greet-name">{user.name?.split(" ")[0]}</span> 👋</h1>
          <p className="greet-sub">Here's your personalized dashboard for today.</p>
        </div>

        <div className="dash-grid">
          {/* Profile — top left */}
          <div className="dash-cell cell-profile">
            <UserProfileWidget user={user} categories={categories} />
          </div>

          {/* Weather — top center */}
          <div className="dash-cell cell-weather">
            <WeatherWidget />
          </div>

          {/* Timer — top right */}
          <div className="dash-cell cell-timer">
            <TimerWidget />
          </div>

          {/* News — bottom left + center */}
          <div className="dash-cell cell-news">
            <NewsWidget />
          </div>

          {/* Notes — bottom right */}
          <div className="dash-cell cell-notes">
            <NotesWidget />
          </div>
        </div>
      </main>
    </div>
  );
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}

export default Dashboard;
