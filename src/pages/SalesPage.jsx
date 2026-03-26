import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SalesPage.css";

const salesProducts = [
  { id: 1, icon: "📱", name: "Samsung Galaxy S25+", brand: "Samsung", price: 89999, original: 109999, rating: 4.8, reviews: 1203, desc: "Snapdragon 8 Elite · 50MP triple cam · 4700mAh · IP68", badge: "40% OFF", category: "Mobile" },
  { id: 2, icon: "💻", name: "HP Spectre x360 14", brand: "HP", price: 139990, original: 169990, rating: 4.7, reviews: 876, desc: "Intel Core Ultra 7 · 2.8K OLED · 2-in-1 · 32GB RAM", badge: "18% OFF", category: "Laptop" },
  { id: 3, icon: "📱", name: "Xiaomi 14 Ultra", brand: "Xiaomi", price: 99999, original: 119999, rating: 4.7, reviews: 654, desc: "Leica optics · Snapdragon 8 Gen 3 · 90W charging", badge: "17% OFF", category: "Mobile" },
  { id: 4, icon: "🎧", name: "Bose QC Ultra Headphones", brand: "Bose", price: 29990, original: 39990, rating: 4.9, reviews: 3412, desc: "World-class ANC · Immersive audio · 24hr battery", badge: "25% OFF", category: "Audio" },
  { id: 5, icon: "💻", name: "Acer Predator Helios Neo 16", brand: "Acer", price: 114990, original: 149990, rating: 4.8, reviews: 982, desc: "RTX 4070 · Intel i9 · 165Hz QHD · 32GB DDR5", badge: "24% OFF", category: "Laptop" },
  { id: 6, icon: "⌚", name: "Apple Watch Ultra 3", brand: "Apple", price: 89900, original: 99900, rating: 4.9, reviews: 2210, desc: "Titanium case · 72hr battery · Precision GPS · S10 chip", badge: "10% OFF", category: "Wearable" },
  { id: 7, icon: "🖥️", name: "LG UltraWide 34\" OLED", brand: "LG", price: 74990, original: 94990, rating: 4.8, reviews: 714, desc: "3440×1440 · 240Hz · 0.03ms · G-Sync + FreeSync", badge: "21% OFF", category: "Monitor" },
  { id: 8, icon: "📱", name: "Nothing Phone (3)", brand: "Nothing", price: 44999, original: 54999, rating: 4.6, reviews: 521, desc: "Glyph Interface 2.0 · Snapdragon 8s Gen 3 · 50MP cam", badge: "18% OFF", category: "Mobile" },
];

const categoryFilters = ["All", "Mobile", "Laptop", "Audio", "Wearable", "Monitor"];

const SalesPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [cart, setCart] = useState([]);
  const [addedId, setAddedId] = useState(null);

  const filtered = salesProducts.filter((p) => filter === "All" || p.category === filter);

  const handleAdd = (id) => {
    setCart((prev) => [...prev, id]);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const discount = (o, c) => Math.round(((o - c) / o) * 100);

  return (
    <div className="sales-root">
      {/* Nav */}
      <nav className="sales-nav">
        <div className="sales-nav-inner">
          <div className="sales-brand" onClick={() => navigate("/landing")}>
            <span>⚡</span><span className="sales-brand-text">NEXUS<span>SHOP</span></span>
          </div>
          <div className="sales-nav-links">
            {["Landing", "About", "Sales", "Deals"].map((p) => (
              <span key={p} className={`snav-link ${p === "Sales" ? "active" : ""}`} onClick={() => navigate(`/${p.toLowerCase()}`)}>{p}</span>
            ))}
          </div>
          <button className="sales-cart-btn">🛒 <span className="scart-badge">{cart.length}</span></button>
        </div>
      </nav>

      {/* Header */}
      <section className="sales-hero">
        <div className="sales-hero-orb orb1" /><div className="sales-hero-orb orb2" />
        <div className="sales-hero-inner">
          <div className="sales-chip">🛒 Sale Season Live Now</div>
          <h1 className="sales-hero-title">Massive <span className="sales-accent">Tech Sale</span><br />Up to 40% Off</h1>
          <p className="sales-hero-sub">Handpicked deals on India's most-loved devices. Limited stock — grab yours before it's gone.</p>
          <div className="countdown-row">
            {[{ val: "04", label: "Days" }, { val: "12", label: "Hours" }, { val: "38", label: "Mins" }, { val: "55", label: "Secs" }].map((c) => (
              <div className="countdown-block" key={c.label}>
                <span className="countdown-num">{c.val}</span>
                <span className="countdown-label">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="sales-filters">
        <div className="sales-filters-inner">
          {categoryFilters.map((f) => (
            <button key={f} className={`sfilter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
          <span className="result-count">{filtered.length} products on sale</span>
        </div>
      </section>

      {/* Products */}
      <section className="sales-products">
        <div className="sales-products-inner">
          {filtered.map((p) => (
            <div className="sales-card" key={p.id}>
              <div className="sc-top">
                <span className="sc-badge">{p.badge}</span>
                <span className="sc-category">{p.category}</span>
                <div className="sc-icon-wrap"><span className="sc-icon">{p.icon}</span></div>
              </div>
              <div className="sc-body">
                <div className="sc-brand">{p.brand}</div>
                <h3 className="sc-name">{p.name}</h3>
                <p className="sc-desc">{p.desc}</p>
                <div className="sc-rating">
                  <span className="sc-stars">{"★".repeat(Math.floor(p.rating))}{"☆".repeat(5 - Math.floor(p.rating))}</span>
                  <span className="sc-rnum">{p.rating}</span>
                  <span className="sc-reviews">({p.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="sc-price-row">
                  <span className="sc-price">₹{p.price.toLocaleString()}</span>
                  <span className="sc-original">₹{p.original.toLocaleString()}</span>
                </div>
                <div className="sc-savings">You save ₹{(p.original - p.price).toLocaleString()} ({discount(p.original, p.price)}%)</div>
              </div>
              <div className="sc-footer">
                <button className={`sc-cart-btn ${addedId === p.id ? "added" : ""}`} onClick={() => handleAdd(p.id)}>
                  {addedId === p.id ? "✓ Added!" : "Add to Cart"}
                </button>
                <button className="sc-buy-btn">Buy Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="sales-footer"><p>© 2025 NexusShop · All prices inclusive of GST</p></footer>
    </div>
  );
};

export default SalesPage;
