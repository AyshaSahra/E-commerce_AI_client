import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DealsPage.css";

const flashDeals = [
  { id: 1, icon: "📱", name: "iPhone 16", brand: "Apple", price: 79900, original: 99900, badge: "FLASH", timeLeft: "02:14:33", desc: "A18 chip · Dynamic Island · 48MP camera" },
  { id: 2, icon: "🎧", name: "Sony WF-1000XM6", brand: "Sony", price: 16990, original: 23990, badge: "FLASH", timeLeft: "00:58:10", desc: "True wireless · 8hr ANC · LDAC codec" },
  { id: 3, icon: "💻", name: "Lenovo IdeaPad Slim 5i", brand: "Lenovo", price: 54990, original: 72990, badge: "FLASH", timeLeft: "03:42:00", desc: "Intel Core Ultra 5 · 2K display · 15.3\" thin" },
];

const bundleDeals = [
  {
    id: 4, icon: "🎮", name: "Ultimate Gaming Bundle",
    items: ["ASUS ROG Phone 9", "ROG Cetra True Wireless", "ROG Power Bank 20000mAh"],
    price: 89999, original: 124999, badge: "Bundle",
    desc: "Everything a mobile gamer needs — curated by our experts."
  },
  {
    id: 5, icon: "🎓", name: "Student Power Pack",
    items: ["MacBook Air M3", "AirPods 4", "Apple Pencil Pro"],
    price: 119900, original: 154900, badge: "Bundle",
    desc: "Perfect combo for college and creative work."
  },
  {
    id: 6, icon: "💼", name: "Work From Home Pro",
    items: ["Dell UltraSharp 27\" 4K", "Logitech MX Keys", "Logitech MX Master 4"],
    price: 74990, original: 99990, badge: "Bundle",
    desc: "Upgrade your home office with this curated setup."
  },
];

const exclusiveDeals = [
  { id: 7,  icon: "📱", name: "Vivo X200 Pro", brand: "Vivo", price: 79999, original: 89999, rating: 4.7, desc: "Zeiss optics · 50MP periscope · Dimensity 9300+" },
  { id: 8,  icon: "🖨️", name: "HP OfficeJet Pro 9135e", brand: "HP", price: 14999, original: 21999, rating: 4.5, desc: "All-in-one · Wi-Fi 6 · Smart Home print" },
  { id: 9,  icon: "📷", name: "Sony ZV-E10 II", brand: "Sony", price: 57990, original: 72990, rating: 4.8, desc: "APS-C · 4K 60fps · Vlog camera for creators" },
  { id: 10, icon: "🔋", name: "Anker SOLIX C800 Plus", brand: "Anker", price: 89990, original: 109990, rating: 4.9, desc: "800W portable power station · LiFePO4 · Solar" },
];

const DealsPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (id) => {
    setCart((prev) => [...prev, id]);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const discount = (o, c) => Math.round(((o - c) / o) * 100);

  return (
    <div className="deals-root">
      {/* Nav */}
      <nav className="deals-nav">
        <div className="deals-nav-inner">
          <div className="deals-brand" onClick={() => navigate("/landing")}>
            <span>⚡</span><span className="deals-brand-text">NEXUS<span>SHOP</span></span>
          </div>
          <div className="deals-nav-links">
            {["Landing", "About", "Sales", "Deals"].map((p) => (
              <span key={p} className={`dnav-link ${p === "Deals" ? "active" : ""}`} onClick={() => navigate(`/${p.toLowerCase()}`)}>{p}</span>
            ))}
          </div>
          <button className="deals-cart-btn">🛒 <span className="dcart-badge">{cart.length}</span></button>
        </div>
      </nav>

      {/* Hero */}
      <section className="deals-hero">
        <div className="deals-hero-orb orb1" /><div className="deals-hero-orb orb2" />
        <div className="deals-hero-inner">
          <div className="deals-chip">💎 Exclusive Member Deals</div>
          <h1 className="deals-hero-title">Today's Best <span className="deals-accent">Deals</span></h1>
          <p className="deals-hero-sub">Flash deals, bundle offers & exclusive discounts — refreshed every 24 hours.</p>
        </div>
      </section>

      {/* Flash Deals */}
      <section className="deals-section">
        <div className="deals-section-inner">
          <div className="deals-section-header">
            <h2><span className="flash-emoji">⚡</span> Flash Deals</h2>
            <span className="deals-section-sub">Ends soon — limited stock</span>
          </div>
          <div className="flash-grid">
            {flashDeals.map((d) => (
              <div className="flash-card" key={d.id}>
                <div className="flash-card-top">
                  <span className="flash-badge">FLASH ⚡</span>
                  <div className="flash-timer">⏱ {d.timeLeft}</div>
                  <span className="flash-icon">{d.icon}</span>
                </div>
                <div className="flash-body">
                  <div className="flash-brand">{d.brand}</div>
                  <h3 className="flash-name">{d.name}</h3>
                  <p className="flash-desc">{d.desc}</p>
                  <div className="flash-pricing">
                    <span className="flash-price">₹{d.price.toLocaleString()}</span>
                    <span className="flash-original">₹{d.original.toLocaleString()}</span>
                    <span className="flash-pct">{discount(d.original, d.price)}% off</span>
                  </div>
                  <div className="flash-stock-bar">
                    <div className="flash-stock-fill" style={{ width: `${Math.random() * 50 + 10}%` }} />
                  </div>
                  <span className="flash-stock-label">Selling fast!</span>
                </div>
                <div className="flash-footer">
                  <button className={`flash-btn ${addedId === d.id ? "added" : ""}`} onClick={() => handleAdd(d.id)}>
                    {addedId === d.id ? "✓ Added!" : "Grab Deal →"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Deals */}
      <section className="deals-section deals-section-dark">
        <div className="deals-section-inner">
          <div className="deals-section-header">
            <h2><span>📦</span> Bundle Deals</h2>
            <span className="deals-section-sub">Save more when you buy together</span>
          </div>
          <div className="bundle-grid">
            {bundleDeals.map((b) => (
              <div className="bundle-card" key={b.id}>
                <div className="bundle-icon">{b.icon}</div>
                <span className="bundle-badge">Bundle Offer</span>
                <h3 className="bundle-name">{b.name}</h3>
                <p className="bundle-desc">{b.desc}</p>
                <ul className="bundle-items">
                  {b.items.map((item) => (
                    <li key={item}><span className="bundle-check">✓</span> {item}</li>
                  ))}
                </ul>
                <div className="bundle-pricing">
                  <span className="bundle-price">₹{b.price.toLocaleString()}</span>
                  <div className="bundle-right">
                    <span className="bundle-original">₹{b.original.toLocaleString()}</span>
                    <span className="bundle-save">Save ₹{(b.original - b.price).toLocaleString()}</span>
                  </div>
                </div>
                <button className={`bundle-btn ${addedId === b.id ? "added" : ""}`} onClick={() => handleAdd(b.id)}>
                  {addedId === b.id ? "✓ Added!" : "Add Bundle to Cart"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive Deals */}
      <section className="deals-section">
        <div className="deals-section-inner">
          <div className="deals-section-header">
            <h2><span>💎</span> Exclusive Member Deals</h2>
            <span className="deals-section-sub">Only for NexusShop members</span>
          </div>
          <div className="exclusive-grid">
            {exclusiveDeals.map((p) => (
              <div className="excl-card" key={p.id}>
                <div className="excl-icon">{p.icon}</div>
                <div className="excl-body">
                  <div className="excl-brand">{p.brand}</div>
                  <h3 className="excl-name">{p.name}</h3>
                  <p className="excl-desc">{p.desc}</p>
                  <div className="excl-rating">{"★".repeat(Math.floor(p.rating))} {p.rating}</div>
                  <div className="excl-pricing">
                    <span className="excl-price">₹{p.price.toLocaleString()}</span>
                    <span className="excl-orig">₹{p.original.toLocaleString()}</span>
                    <span className="excl-pct">{discount(p.original, p.price)}% off</span>
                  </div>
                </div>
                <button className={`excl-btn ${addedId === p.id ? "added" : ""}`} onClick={() => handleAdd(p.id)}>
                  {addedId === p.id ? "✓ Added!" : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="deals-footer"><p>© 2025 NexusShop · Deals refresh daily at midnight IST</p></footer>
    </div>
  );
};

export default DealsPage;
