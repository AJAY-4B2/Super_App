import React from "react";
import "./UserProfileWidget.css";

const UserProfileWidget = ({ user, categories }) => {
  return (
    <div className="card upw">
      <div className="upw-header">
        <div className="upw-avatar">
          {user.name?.[0]?.toUpperCase() || "U"}
        </div>
        <div>
          <h3 className="upw-name">{user.name}</h3>
          <p className="upw-username">@{user.username}</p>
        </div>
      </div>

      <div className="upw-divider" />

      <div className="upw-info">
        {[
          { icon: "✉️", label: "Email", value: user.email },
          { icon: "📱", label: "Mobile", value: user.mobile },
        ].map((item) => (
          <div className="upw-info-row" key={item.label}>
            <span className="upw-info-icon">{item.icon}</span>
            <div>
              <p className="upw-info-label">{item.label}</p>
              <p className="upw-info-value">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="upw-divider" />

      <div>
        <p className="upw-cats-label">Interests</p>
        <div className="upw-cats">
          {categories.map((cat) => (
            <span className="badge" key={cat}>{cat}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfileWidget;
