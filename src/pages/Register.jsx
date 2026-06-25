import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import "./Register.css";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validators = {
    name: (v) => {
      if (!v.trim()) return "Name is required.";
      if (!/^[a-zA-Z\s]+$/.test(v)) return "Name must contain only letters.";
      return "";
    },
    username: (v) => {
      if (!v.trim()) return "Username is required.";
      if (/\s/.test(v)) return "Username cannot contain spaces.";
      if (!/^[a-zA-Z0-9_]+$/.test(v)) return "Username must be alphanumeric.";
      return "";
    },
    email: (v) => {
      if (!v.trim()) return "Email is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address.";
      return "";
    },
    mobile: (v) => {
      if (!v.trim()) return "Mobile number is required.";
      if (!/^\d{10}$/.test(v)) return "Mobile must be exactly 10 digits.";
      return "";
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, username: true, email: true, mobile: true };
    setTouched(allTouched);

    const newErrors = {};
    Object.keys(validators).forEach((field) => {
      const err = validators[field](formData[field]);
      if (err) newErrors[field] = err;
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setUser(formData);
      navigate("/categories");
    }
  };

  const fields = [
    { name: "name", label: "Full Name", placeholder: "John Doe", type: "text" },
    { name: "username", label: "Username", placeholder: "johndoe_99", type: "text" },
    { name: "email", label: "Email Address", placeholder: "john@example.com", type: "email" },
    { name: "mobile", label: "Mobile Number", placeholder: "9876543210", type: "tel" },
  ];

  return (
    <div className="register-page">
      {/* Left Panel */}
      <div className="register-left">
        <div className="register-left-content">
          <div className="register-logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">SuperApp</span>
          </div>
          <h1 className="register-headline">
            Your world,<br />
            <span className="headline-accent">one dashboard.</span>
          </h1>
          <p className="register-subtext">
            Weather, news, notes, timers, and entertainment — all in one personalized space.
          </p>
          <div className="register-features">
            {[
              { icon: "🌤️", label: "Live Weather" },
              { icon: "📰", label: "Real-time News" },
              { icon: "🎬", label: "Movie Discovery" },
              { icon: "📝", label: "Smart Notes" },
            ].map((f) => (
              <div className="feature-chip" key={f.label}>
                <span>{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
          <div className="register-decoration">
            <div className="deco-circle deco-1" />
            <div className="deco-circle deco-2" />
            <div className="deco-circle deco-3" />
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="register-right">
        <div className="register-form-wrapper page-enter">
          <div className="form-header">
            <h2>Create your account</h2>
            <p>Fill in the details below to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form" noValidate>
            {fields.map((field) => (
              <div className="form-group" key={field.name}>
                <label className="form-label" htmlFor={field.name}>
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={field.placeholder}
                  className={`form-input ${errors[field.name] && touched[field.name] ? "error" : ""}`}
                  autoComplete="off"
                />
                {errors[field.name] && touched[field.name] && (
                  <span className="error-msg">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <circle cx="6" cy="6" r="6" fill="#ef4444" opacity="0.2"/>
                      <path d="M6 3.5v3M6 8.5v.5" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    {errors[field.name]}
                  </span>
                )}
              </div>
            ))}

            <button type="submit" className="btn btn-primary register-submit">
              Continue to Category Selection
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
