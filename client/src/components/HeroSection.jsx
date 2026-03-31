import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content animate-fade-in">
        <h1 className="hero-title">
          Find Your Perfect <br /> Home Away From Home
        </h1>
        <p className="hero-subtitle">
          Discover premium hostels and PGs with top-notch amenities, verified reviews, and seamless booking.
        </p>
        
        <div className="search-box">
          <div className="search-input-group">
            <span className="search-icon">📍</span>
            <input type="text" placeholder="Where do you want to stay?" className="search-input" />
          </div>
          <div className="search-input-group">
            <span className="search-icon">🏢</span>
            <select className="search-input">
              <option value="">Any Type</option>
              <option value="hostel">Hostel</option>
              <option value="pg">PG</option>
            </select>
          </div>
          <button className="btn btn-primary search-btn">Search Now</button>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Verified PGs</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Happy Users</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">Cities</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
