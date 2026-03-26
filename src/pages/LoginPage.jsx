import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setLoginError("");
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    // Simulate login — in real app, call your backend API here
    setTimeout(() => {
      setLoading(false);
      navigate("/landing");
    }, 1500);
  };

  return (
    <div className="login-root">
      <div className="login-bg">
        <div className="login-orb orb-a" />
        <div className="login-orb orb-b" />
        <div className="login-grid" />
      </div>

      <div className="login-container">
        {/* Left — decorative side */}
        <div className="login-deco">
          <div className="deco-inner">
            <div className="brand-logo" onClick={() => navigate("/")}>
              <span className="brand-icon">⚡</span>
              <span className="brand-name">NEXUS<span>SHOP</span></span>
            </div>
            <div className="deco-cards">
              {[
                { icon: "📱", name: "iPhone 16 Pro", price: "₹1,29,900", badge: "New" },
                { icon: "💻", name: "MacBook Pro M4", price: "₹2,19,000", badge: "Hot" },
                { icon: "🎧", name: "AirPods Pro 3", price: "₹26,900", badge: "Deal" },
              ].map((item, i) => (
                <div className="deco-product-card" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                  <span className="deco-card-icon">{item.icon}</span>
                  <div className="deco-card-info">
                    <span className="deco-card-name">{item.name}</span>
                    <span className="deco-card-price">{item.price}</span>
                  </div>
                  <span className={`deco-badge badge-${item.badge.toLowerCase()}`}>{item.badge}</span>
                </div>
              ))}
            </div>
            <p className="deco-quote">"Your next upgrade is one login away."</p>
          </div>
        </div>

        {/* Right — Form */}
        <div className="login-right">
          <div className="login-card">
            <div className="lcard-header">
              <div className="welcome-chip">👋 Welcome back</div>
              <h2>Sign In to NexusShop</h2>
              <p>Access exclusive tech deals and your orders</p>
            </div>

            {loginError && (
              <div className="login-alert">
                <span>⚠️</span> {loginError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form" noValidate>
              <div className={`lfield ${errors.username ? "has-error" : formData.username ? "filled" : ""}`}>
                <label>Username or Email</label>
                <div className="linput-wrap">
                  <span className="linput-icon">👤</span>
                  <input
                    type="text"
                    name="username"
                    placeholder="Enter your username or email"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                  />
                </div>
                {errors.username && <span className="lerror">{errors.username}</span>}
              </div>

              <div className={`lfield ${errors.password ? "has-error" : formData.password ? "filled" : ""}`}>
                <label>Password</label>
                <div className="linput-wrap">
                  <span className="linput-icon">🔑</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                  <button type="button" className="toggle-eye" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {errors.password && <span className="lerror">{errors.password}</span>}
              </div>

              <div className="login-options">
                <label className="remember-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <span className="forgot-link">Forgot password?</span>
              </div>

              <button type="submit" className={`login-btn ${loading ? "loading" : ""}`} disabled={loading}>
                {loading ? <span className="spinner" /> : "Sign In →"}
              </button>

              <div className="divider"><span>or continue with</span></div>

              <div className="social-row">
                <button type="button" className="social-btn">
                  <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M44.5 20H24v8.5h11.9C34.5 33.9 30 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6-6C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.8 0 20-7.8 20-21 0-1.3-.2-2.7-.5-4z"/></svg>
                  Google
                </button>
                <button type="button" className="social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.74-1.33-1.74-1.08-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.06 1.82 2.8 1.3 3.48.99.1-.77.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  GitHub
                </button>
              </div>

              <p className="signup-redirect">
                Don't have an account? <span className="link" onClick={() => navigate("/signup")}>Create one free</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
