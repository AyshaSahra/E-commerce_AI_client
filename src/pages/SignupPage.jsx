import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignupPage.css";

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Enter a valid email address";
    if (formData.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.phone.match(/^\+?[0-9]{10,14}$/))
      newErrors.phone = "Enter a valid phone number";
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 1500);
  };

  const strengthLevel = () => {
    const p = formData.password;
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  };

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthClass = ["", "weak", "fair", "good", "strong"];
  const level = strengthLevel();

  return (
    <div className="signup-root">
      <div className="signup-bg">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
        <div className="grid-lines" />
      </div>

      <div className="signup-container">
        {/* Left Panel */}
        <div className="signup-left">
          <div className="brand-logo">
            <span className="brand-icon">⚡</span>
            <span className="brand-name">NEXUS<span>SHOP</span></span>
          </div>
          <h1 className="left-headline">
            The Future of <br />
            <span className="highlight-text">Tech Shopping</span><br />
            Starts Here.
          </h1>
          <p className="left-sub">
            Join thousands of tech enthusiasts. Get exclusive access to deals
            on mobiles, laptops, and cutting-edge accessories.
          </p>
          <div className="left-features">
            {["🚀 Fastest Delivery", "🔒 Secure Payments", "🎁 Exclusive Member Deals", "💎 Premium Support"].map((f) => (
              <div className="feature-pill" key={f}>{f}</div>
            ))}
          </div>
          <div className="left-stats">
            <div className="stat"><span className="stat-num">50K+</span><span className="stat-label">Products</span></div>
            <div className="stat"><span className="stat-num">2M+</span><span className="stat-label">Customers</span></div>
            <div className="stat"><span className="stat-num">4.9★</span><span className="stat-label">Rating</span></div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="signup-right">
          <div className="signup-card">
            <div className="card-header">
              <h2>Create Account</h2>
              <p>Already have an account? <span className="link" onClick={() => navigate("/login")}>Sign in</span></p>
            </div>

            <form onSubmit={handleSubmit} className="signup-form" noValidate>
              <div className={`field-group ${errors.name ? "has-error" : formData.name ? "has-value" : ""}`}>
                <label>Full Name</label>
                <div className="input-wrap">
                  <span className="input-icon">👤</span>
                  <input type="text" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} />
                </div>
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              <div className={`field-group ${errors.email ? "has-error" : formData.email ? "has-value" : ""}`}>
                <label>Email Address</label>
                <div className="input-wrap">
                  <span className="input-icon">✉️</span>
                  <input type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} />
                </div>
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              <div className={`field-group ${errors.phone ? "has-error" : formData.phone ? "has-value" : ""}`}>
                <label>Phone Number</label>
                <div className="input-wrap">
                  <span className="input-icon">📱</span>
                  <input type="tel" name="phone" placeholder="+91 9876543210" value={formData.phone} onChange={handleChange} />
                </div>
                {errors.phone && <span className="error-msg">{errors.phone}</span>}
              </div>

              <div className={`field-group ${errors.password ? "has-error" : formData.password ? "has-value" : ""}`}>
                <label>Password</label>
                <div className="input-wrap">
                  <span className="input-icon">🔑</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Min. 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button type="button" className="toggle-eye" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {formData.password && (
                  <div className="strength-bar">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`strength-segment ${i <= level ? strengthClass[level] : ""}`} />
                    ))}
                    <span className="strength-text">{strengthLabel[level]}</span>
                  </div>
                )}
                {errors.password && <span className="error-msg">{errors.password}</span>}
              </div>

              <div className={`field-group ${errors.confirmPassword ? "has-error" : formData.confirmPassword ? "has-value" : ""}`}>
                <label>Confirm Password</label>
                <div className="input-wrap">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  <button type="button" className="toggle-eye" onClick={() => setShowConfirm(!showConfirm)}>
                    {showConfirm ? "🙈" : "👁️"}
                  </button>
                </div>
                {errors.confirmPassword && <span className="error-msg">{errors.confirmPassword}</span>}
              </div>

              <button type="submit" className={`submit-btn ${loading ? "loading" : ""}`} disabled={loading}>
                {loading ? <span className="spinner" /> : "Create Account →"}
              </button>

              <p className="terms-note">
                By creating an account you agree to our <span className="link">Terms</span> and <span className="link">Privacy Policy</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
