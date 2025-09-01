import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to Our 
            <span className="gradient-text"> Amazing Platform</span>
          </h1>
          <p className="hero-subtitle">
            Discover the future of digital experience with our cutting-edge solutions. 
            Join thousands of satisfied users worldwide.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-card">
            <div className="card-icon">🚀</div>
            <h4>Fast & Reliable</h4>
          </div>
          <div className="floating-card">
            <div className="card-icon">🔒</div>
            <h4>Secure</h4>
          </div>
          <div className="floating-card">
            <div className="card-icon">🎨</div>
            <h4>Beautiful</h4>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Premium Quality</h3>
              <p>Experience top-notch service with our premium features and dedicated support.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Blazing fast performance that ensures seamless user experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Secure & Safe</h3>
              <p>Your privacy and security are our top priorities with advanced encryption.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Happy Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join our community today and experience the difference</p>
            <button className="btn btn-large">Start Free Trial</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;