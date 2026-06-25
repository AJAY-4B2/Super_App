import React, { useState, useEffect, useRef, useCallback } from "react";
import "./TimerWidget.css";

const TimerWidget = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  const start = useCallback(() => {
    const total = hours * 3600 + minutes * 60 + seconds;
    if (total === 0) return;
    setTotalSeconds(total);
    setRemaining(total);
    setRunning(true);
    setFinished(false);
  }, [hours, minutes, seconds]);

  const pause = () => { setRunning(false); clearInterval(intervalRef.current); };
  const resume = () => { setRunning(true); };

  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setFinished(false);
    setRemaining(0);
    setTotalSeconds(0);
  };

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const displayH = Math.floor(remaining / 3600);
  const displayM = Math.floor((remaining % 3600) / 60);
  const displayS = remaining % 60;
  const pad = (n) => String(n).padStart(2, "0");

  const progress = totalSeconds > 0 ? ((totalSeconds - remaining) / totalSeconds) * 100 : 0;
  const circumference = 2 * Math.PI * 52;

  const isActive = totalSeconds > 0;

  return (
    <div className="card tw">
      <p className="widget-label">Countdown Timer</p>

      {finished && (
        <div className="tw-alert">
          🔔 Time's up! Great work!
        </div>
      )}

      {/* Circular display */}
      <div className="tw-circle-wrap">
        <svg width="130" height="130" viewBox="0 0 130 130">
          <circle cx="65" cy="65" r="52" fill="none" stroke="var(--border)" strokeWidth="6" />
          <circle
            cx="65" cy="65" r="52"
            fill="none"
            stroke={finished ? "var(--success)" : "var(--accent)"}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (progress / 100) * circumference}
            transform="rotate(-90 65 65)"
            style={{ transition: "stroke-dashoffset 0.8s ease" }}
          />
        </svg>
        <div className="tw-time-display">
          {isActive ? (
            <span className="tw-time">{pad(displayH)}:{pad(displayM)}:{pad(displayS)}</span>
          ) : (
            <span className="tw-time tw-time-placeholder">00:00:00</span>
          )}
        </div>
      </div>

      {/* Input fields */}
      {!isActive && (
        <div className="tw-inputs">
          {[
            { label: "HH", value: hours, set: setHours, max: 23 },
            { label: "MM", value: minutes, set: setMinutes, max: 59 },
            { label: "SS", value: seconds, set: setSeconds, max: 59 },
          ].map((field) => (
            <div className="tw-input-group" key={field.label}>
              <label className="tw-input-label">{field.label}</label>
              <input
                type="number"
                min="0"
                max={field.max}
                value={field.value}
                onChange={(e) => {
                  const v = Math.min(field.max, Math.max(0, parseInt(e.target.value) || 0));
                  field.set(v);
                }}
                className="tw-input"
              />
            </div>
          ))}
        </div>
      )}

      {/* Controls */}
      <div className="tw-controls">
        {!isActive ? (
          <button className="btn btn-primary tw-btn" onClick={start}>
            ▶ Start
          </button>
        ) : (
          <>
            <button className="btn btn-ghost tw-btn-sm" onClick={reset}>↺ Reset</button>
            {running ? (
              <button className="btn btn-outline tw-btn-sm" onClick={pause}>⏸ Pause</button>
            ) : (
              <button className="btn btn-primary tw-btn-sm" onClick={resume}>▶ Resume</button>
            )}
          </>
        )}
      </div>

      {/* Quick presets */}
      {!isActive && (
        <div className="tw-presets">
          {[
            { label: "5 min", s: 300 },
            { label: "10 min", s: 600 },
            { label: "25 min", s: 1500 },
            { label: "1 hr", s: 3600 },
          ].map((p) => (
            <button
              key={p.label}
              className="tw-preset"
              onClick={() => {
                setHours(Math.floor(p.s / 3600));
                setMinutes(Math.floor((p.s % 3600) / 60));
                setSeconds(p.s % 60);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimerWidget;
