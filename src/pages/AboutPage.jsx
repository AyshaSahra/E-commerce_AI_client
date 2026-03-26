import React from "react";
import { useNavigate } from "react-router-dom";
import "./AboutPage.css";

const teamMembers = [
  { name: "Arjun Mehta", role: "Co-Founder & CEO", emoji: "👨‍💼", bio: "Ex-Amazon, 12 years in e-commerce. Passionate about making tech accessible to everyone." },
  { name: "Priya Nair", role: "CTO & Co-Founder", emoji: "👩‍💻", bio: "MIT grad, full-stack architect. Built NexusShop from the ground up with 0 to 2M users." },
  { name: "Rahul Sharma", role: "Head of Product", emoji: "🧑‍🎨", bio: "Former Google PM. Obsessed with UX and building products people love." },
  { name: "Sneha Rao", role: "Head of Operations", emoji: "👩‍🔧", bio: "Logistics wizard. Responsible for our 24-hour delivery promise." },
];

const milestones = [
  { year: "2019", label: "Founded in Bangalore" },
  { year: "2020", label: "First 10,000 customers" },
  { year: "2021", label: "₹50 Cr revenue milestone" },
  { year: "2022", label: "Expanded to 100+ cities" },
  { year: "2023", label: "2 Million happy users" },
  { year: "2025", label: "India's #1 tech store" },
];

const values = [
  { icon: "💡", title: "Innovation First", desc: "We stock products before they even hit mainstream. Our buyers travel the world to source the latest tech." },
  { icon: "🔒", title: "100% Authentic", desc: "Every product comes with a warranty. We partner directly with brands — no grey-market goods, ever." },
  { icon: "⚡", title: "Speed is a Feature", desc: "24-hour delivery to 100+ cities. Because waiting is the worst part of buying something new." },
  { icon: "🤝", title: "Customer for Life", desc: "Our support team is real humans, available 24/7. We don't stop caring after the sale." },
];

const AboutPage = () => {
  const navigate = useNavigate();
  return (
    <div className="about-root">
      <nav className="about-nav">
        <div className="about-nav-inner">
          <div className="about-brand" onClick={() => navigate("/landing")}>
            <span>⚡</span><span className="about-brand-text">NEXUS<span>SHOP</span></span>
          </div>
          <div className="about-nav-links">
            {["Landing", "About", "Sales", "Deals"].map((p) => (
              <span key={p} className={`anav-link ${p === "About" ? "active" : ""}`} onClick={() => navigate(`/${p.toLowerCase()}`)}>{p}</span>
            ))}
          </div>
        </div>
      </nav>

      <section className="about-hero">
        <div className="about-hero-orb orb1" /><div className="about-hero-orb orb2" />
        <div className="about-hero-inner">
          <div className="about-chip">🏢 Our Story</div>
          <h1 className="about-hero-title">We're on a mission to<br /><span className="about-accent">democratize tech</span></h1>
          <p className="about-hero-sub">NexusShop was born in a Bangalore garage in 2019. Today, we're India's fastest-growing tech marketplace — connecting millions with the world's best devices.</p>
        </div>
      </section>

      <section className="about-stats">
        {[
          { num: "2M+", label: "Happy Customers", icon: "😊" },
          { num: "50K+", label: "Products Listed", icon: "📦" },
          { num: "100+", label: "Cities Served", icon: "🏙️" },
          { num: "4.9★", label: "Average Rating", icon: "⭐" },
        ].map((s) => (
          <div className="astat-card" key={s.label}>
            <span className="astat-icon">{s.icon}</span>
            <span className="astat-num">{s.num}</span>
            <span className="astat-label">{s.label}</span>
          </div>
        ))}
      </section>

      <section className="about-values">
        <div className="about-section-inner">
          <h2 className="section-heading">What We Stand For</h2>
          <div className="values-grid">
            {values.map((v) => (
              <div className="value-card" key={v.title}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-timeline">
        <div className="about-section-inner">
          <h2 className="section-heading">Our Journey</h2>
          <div className="timeline-list">
            {milestones.map((m, i) => (
              <div className="timeline-item" key={m.year}>
                <div className="tl-left">
                  <span className="tl-year">{m.year}</span>
                </div>
                <div className="tl-dot-col">
                  <div className="tl-dot" />
                  {i < milestones.length - 1 && <div className="tl-line" />}
                </div>
                <div className="tl-right">
                  <span className="tl-label">{m.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="about-section-inner">
          <h2 className="section-heading">Meet the Team</h2>
          <div className="team-grid">
            {teamMembers.map((m) => (
              <div className="team-card" key={m.name}>
                <div className="team-avatar">{m.emoji}</div>
                <h3 className="team-name">{m.name}</h3>
                <span className="team-role">{m.role}</span>
                <p className="team-bio">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to experience the future of tech shopping?</h2>
        <p>Join 2 million customers who trust NexusShop.</p>
        <button className="about-cta-btn" onClick={() => navigate("/landing")}>Shop Now →</button>
      </section>

      <footer className="about-footer"><p>© 2025 NexusShop · Built with ⚡ in Bangalore</p></footer>
    </div>
  );
};

export default AboutPage;
