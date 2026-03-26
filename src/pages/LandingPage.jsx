import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const allProducts = [
  // Mobiles
  { id: 1, category: "mobiles", name: "iPhone 16 Pro Max", brand: "Apple", price: 134900, originalPrice: 149900, rating: 4.9, reviews: 2341, badge: "New", icon: "📱", desc: "A18 Pro chip, titanium design, 48MP ProCamera system" },
  { id: 2, category: "mobiles", name: "Samsung Galaxy S25 Ultra", brand: "Samsung", price: 124999, originalPrice: 139999, rating: 4.8, reviews: 1876, badge: "Hot", icon: "📱", desc: "Snapdragon 8 Elite, 200MP camera, built-in S Pen" },
  { id: 3, category: "mobiles", name: "OnePlus 13R", brand: "OnePlus", price: 39999, originalPrice: 45999, rating: 4.7, reviews: 983, badge: "Deal", icon: "📱", desc: "Snapdragon 8 Gen 3, 50MP triple camera, 100W charging" },
  { id: 4, category: "mobiles", name: "Google Pixel 9 Pro", brand: "Google", price: 109999, originalPrice: 119999, rating: 4.8, reviews: 721, badge: "Sale", icon: "📱", desc: "Tensor G4 chip, AI photography, 7 years of updates" },
  // Laptops
  { id: 5, category: "laptops", name: "MacBook Pro M4 Pro", brand: "Apple", price: 219900, originalPrice: 249900, rating: 4.9, reviews: 3102, badge: "New", icon: "💻", desc: "M4 Pro chip, 14-inch Liquid Retina XDR, 24GB RAM" },
  { id: 6, category: "laptops", name: "Dell XPS 15 (2025)", brand: "Dell", price: 189990, originalPrice: 209990, rating: 4.7, reviews: 1542, badge: "Hot", icon: "💻", desc: "Intel Core Ultra 9, OLED display, 64GB RAM" },
  { id: 7, category: "laptops", name: "ASUS ROG Zephyrus G16", brand: "ASUS", price: 174990, originalPrice: 194990, rating: 4.8, reviews: 892, badge: "Gaming", icon: "💻", desc: "RTX 4090, 240Hz OLED, AMD Ryzen 9" },
  { id: 8, category: "laptops", name: "Lenovo ThinkPad X1 Carbon", brand: "Lenovo", price: 159990, originalPrice: 174990, rating: 4.7, reviews: 673, badge: "Pro", icon: "💻", desc: "Intel Core Ultra 7, 14-inch 2.8K, 32GB LPDDR5" },
  // Accessories
  { id: 9,  category: "accessories", name: "AirPods Pro 3", brand: "Apple", price: 26900, originalPrice: 29900, rating: 4.8, reviews: 4210, badge: "New", icon: "🎧", desc: "H2 chip, active noise cancellation, 30hrs battery" },
  { id: 10, category: "accessories", name: "Sony WH-1000XM6", brand: "Sony", price: 34990, originalPrice: 39990, rating: 4.9, reviews: 3871, badge: "Best", icon: "🎧", desc: "Industry-leading ANC, 30hr playback, LDAC support" },
  { id: 11, category: "accessories", name: "Samsung 65W Charger", brand: "Samsung", price: 2499, originalPrice: 3499, rating: 4.6, reviews: 1234, badge: "Deal", icon: "🔌", desc: "GaN technology, multi-port, ultra-fast charging" },
  { id: 12, category: "accessories", name: "Logitech MX Master 4", brand: "Logitech", price: 11999, originalPrice: 13999, rating: 4.9, reviews: 2781, badge: "Pro", icon: "🖱️", desc: "8K DPI sensor, ergonomic design, 3-device pairing" },
];

const categories = [
  { id: "all", label: "All Products", icon: "🛍️" },
  { id: "mobiles", label: "Mobiles", icon: "📱" },
  { id: "laptops", label: "Laptops", icon: "💻" },
  { id: "accessories", label: "Accessories", icon: "🎧" },
];

const badgeColors = {
  New: "badge-new", Hot: "badge-hot", Deal: "badge-deal", Sale: "badge-sale",
  Gaming: "badge-gaming", Pro: "badge-pro", Best: "badge-best",
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [addedId, setAddedId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    { title: "iPhone 16 Pro Max", sub: "The most powerful iPhone ever — now 12% off", price: "₹1,34,900", icon: "📱", accent: "#00e5ff" },
    { title: "MacBook Pro M4", sub: "Outrageously fast. Brilliantly thin.", price: "₹2,19,900", icon: "💻", accent: "#a855f7" },
    { title: "Sony WH-1000XM6", sub: "The silence you deserve, the sound you love.", price: "₹34,990", icon: "🎧", accent: "#34d399" },
  ];

  useEffect(() => {
    const timer = setInterval(() => setHeroSlide((s) => (s + 1) % heroSlides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const filtered = allProducts
    .filter((p) => activeCategory === "all" || p.category === activeCategory)
    .filter((p) =>
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]);
  };

  const discount = (orig, curr) => Math.round(((orig - curr) / orig) * 100);

  return (
    <div className="landing-root">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="nav-inner">
          <div className="nav-brand" onClick={() => navigate("/landing")}>
            <span>⚡</span>
            <span className="nav-brand-text">NEXUS<span>SHOP</span></span>
          </div>

          <div className="nav-links">
            {["Landing", "About", "Sales", "Deals"].map((page) => (
              <span
                key={page}
                className={`nav-link ${window.location.pathname.includes(page.toLowerCase()) ? "active" : ""}`}
                onClick={() => navigate(`/${page.toLowerCase()}`)}
              >
                {page}
              </span>
            ))}
          </div>

          <div className="nav-search">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search phones, laptops..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="nav-actions">
            <button className="nav-icon-btn" title="Wishlist">
              ❤️ <span className="nav-badge">{wishlist.length}</span>
            </button>
            <button className="nav-icon-btn cart-btn" title="Cart">
              🛒 <span className="nav-badge">{cart.reduce((a, c) => a + c.qty, 0)}</span>
            </button>
            <div className="nav-avatar" title="Profile">JD</div>
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            {["Landing", "About", "Sales", "Deals"].map((p) => (
              <span key={p} className="mobile-link" onClick={() => { navigate(`/${p.toLowerCase()}`); setMenuOpen(false); }}>{p}</span>
            ))}
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-bg-orbs">
          <div className="hero-orb h-orb1" />
          <div className="hero-orb h-orb2" />
        </div>
        <div className="hero-inner">
          <div className="hero-text">
            <div className="hero-chip">🔥 Limited Time — Up to 40% Off</div>
            <h1 className="hero-title">
              Shop the Best<br />
              <span className="hero-accent">{heroSlides[heroSlide].title}</span>
            </h1>
            <p className="hero-sub">{heroSlides[heroSlide].sub}</p>
            <div className="hero-price">{heroSlides[heroSlide].price}</div>
            <div className="hero-btns">
              <button className="hero-btn-primary" onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })}>
                Shop Now →
              </button>
              <button className="hero-btn-secondary" onClick={() => navigate("/deals")}>
                View Deals
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-float-card">
              <span className="hero-product-icon">{heroSlides[heroSlide].icon}</span>
              <div className="hero-float-dots">
                {heroSlides.map((_, i) => (
                  <div key={i} className={`hero-dot ${i === heroSlide ? "active" : ""}`} onClick={() => setHeroSlide(i)} />
                ))}
              </div>
            </div>
            <div className="hero-stat-pill pill1">🚚 Free Delivery</div>
            <div className="hero-stat-pill pill2">🔒 Secure Pay</div>
            <div className="hero-stat-pill pill3">↩️ 30-Day Return</div>
          </div>
        </div>
      </section>

      {/* ── Category Tabs ── */}
      <section className="category-section">
        <div className="category-inner">
          {categories.map((c) => (
            <button
              key={c.id}
              className={`cat-btn ${activeCategory === c.id ? "active" : ""}`}
              onClick={() => setActiveCategory(c.id)}
            >
              <span>{c.icon}</span> {c.label}
            </button>
          ))}
          <div className="sort-wrap">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* ── Products Grid ── */}
      <section className="products-section" id="products">
        <div className="products-header">
          <h2>{activeCategory === "all" ? "All Products" : categories.find(c => c.id === activeCategory)?.label}</h2>
          <span className="product-count">{filtered.length} items</span>
        </div>
        <div className="products-grid">
          {filtered.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-card-top">
                <span className={`prod-badge ${badgeColors[product.badge] || "badge-new"}`}>{product.badge}</span>
                <button
                  className={`wishlist-btn ${wishlist.includes(product.id) ? "wishlisted" : ""}`}
                  onClick={() => toggleWishlist(product.id)}
                >
                  {wishlist.includes(product.id) ? "❤️" : "🤍"}
                </button>
                <div className="product-icon-wrap">
                  <span className="product-icon">{product.icon}</span>
                </div>
              </div>
              <div className="product-card-body">
                <div className="product-brand">{product.brand}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                <div className="product-rating">
                  <span className="stars">{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}</span>
                  <span className="rating-num">{product.rating}</span>
                  <span className="review-count">({product.reviews.toLocaleString()})</span>
                </div>
                <div className="product-pricing">
                  <span className="current-price">₹{product.price.toLocaleString()}</span>
                  <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="discount-pct">{discount(product.originalPrice, product.price)}% off</span>
                </div>
              </div>
              <div className="product-card-footer">
                <button
                  className={`add-cart-btn ${addedId === product.id ? "added" : ""}`}
                  onClick={() => handleAddToCart(product)}
                >
                  {addedId === product.id ? "✓ Added!" : "Add to Cart"}
                </button>
                <button className="buy-now-btn">Buy Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span>⚡</span>
            <span className="nav-brand-text">NEXUS<span>SHOP</span></span>
          </div>
          <p className="footer-sub">India's #1 destination for tech products</p>
          <div className="footer-links">
            {["About", "Sales", "Deals", "Privacy Policy", "Contact"].map((l) => (
              <span key={l} className="footer-link" onClick={() => navigate(`/${l.toLowerCase().replace(" ", "-")}`)}>{l}</span>
            ))}
          </div>
          <p className="footer-copy">© 2025 NexusShop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
