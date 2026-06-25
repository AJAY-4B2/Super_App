import React, { useState } from "react";
import { useStore } from "../store/useStore";
import "./NotesWidget.css";

const NotesWidget = () => {
  const { notes, setNotes } = useStore();
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setNotes(e.target.value);
    setSaved(false);
  };

  const handleSave = () => {
    setNotes(notes);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    setNotes("");
    setSaved(false);
  };

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const charCount = notes.length;

  return (
    <div className="card notw">
      <div className="notw-header">
        <div>
          <p className="widget-label">Quick Notes</p>
          <p className="notw-count">{wordCount} words · {charCount} chars</p>
        </div>
        {saved && <span className="notw-saved">✓ Saved</span>}
      </div>

      <textarea
        className="notw-textarea"
        value={notes}
        onChange={handleChange}
        placeholder="Jot down your thoughts, to-dos, or ideas here... Notes are auto-saved to your browser."
        spellCheck="true"
      />

      <div className="notw-footer">
        <button className="btn btn-ghost notw-clear" onClick={handleClear} disabled={!notes}>
          🗑️ Clear
        </button>
        <button className="btn btn-primary notw-save" onClick={handleSave}>
          💾 Save
        </button>
      </div>

      <p className="notw-hint">💡 Notes persist across page reloads</p>
    </div>
  );
};

export default NotesWidget;
