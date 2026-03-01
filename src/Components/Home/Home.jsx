import React from 'react';
import './Home.css'


function Home() {
  return (
    <>
      <section id="home" className="hero-section">
        <div className="home-content">
          <div className="welcome-badge">
            <svg className="coffee-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 11V8C17 5.79086 15.2091 4 13 4H6C3.79086 4 2 5.79086 2 8V11C2 13.2091 3.79086 15 6 15H13C15.2091 15 17 13.2091 17 11Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M17 11C18.6569 11 20 9.65685 20 8C20 6.34315 18.6569 5 17 5" stroke="currentColor" strokeWidth="2"/>
              <path d="M4 15V17C4 18.6569 5.34315 20 7 20H12C13.6569 20 15 18.6569 15 17V15" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Welcome to</span>
          </div>

          <div className="home-logo-text">
            <span className="cafe-text">CAFE</span>
            <span className="delight-text">DELIGHT</span>
          </div>

          <p className="tagline">Enjoy the best coffee and snacks in town!</p>
          
          <div className="cta-buttons">
            <a href="/menu" className="cta-primary">
              <span>Explore Menu</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="/about" className="cta-secondary">
              <span>Our Story</span>
            </a>
          </div>
        </div>

        <div className="floating-decorations">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 11V8C17 5.79086 15.2091 4 13 4H6C3.79086 4 2 5.79086 2 8V11C2 13.2091 3.79086 15 6 15H13C15.2091 15 17 13.2091 17 11Z"/>
                <path d="M17 11C18.6569 11 20 9.65685 20 8C20 6.34315 18.6569 5 17 5"/>
                <path d="M4 15V17C4 18.6569 5.34315 20 7 20H12C13.6569 20 15 18.6569 15 17V15"/>
              </svg>
            </div>
            <h3>Premium Quality</h3>
            <p>We use only the finest, ethically sourced coffee beans and fresh ingredients</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h3>Fast Service</h3>
            <p>Quick preparation without compromising on quality or taste</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <h3>Friendly Staff</h3>
            <p>Our experienced baristas create the perfect cup every time</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <h3>Cozy Atmosphere</h3>
            <p>Relax in our warm, welcoming space perfect for work or leisure</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Menu Items</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5+</div>
            <div className="stat-label">Years Experience</div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home; 