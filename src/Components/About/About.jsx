import React from 'react';
import './About.css';

function About() {
    return (
        <section className="about-section">
            <div className="about-hero">
                <div className="about-badge">
                    <span>Our Story</span>
                </div>
                <h1 className="about-heading">Crafting Moments Since 2021</h1>
                <p className="about-subtitle">Where every cup tells a story and every visit creates memories</p>
            </div>

            <div className="about-content">
                {/* Story Card */}
                <div className="about-card about-story">
                    <div className="card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 11V8C17 5.79086 15.2091 4 13 4H6C3.79086 4 2 5.79086 2 8V11C2 13.2091 3.79086 15 6 15H13C15.2091 15 17 13.2091 17 11Z"/>
                            <path d="M17 11C18.6569 11 20 9.65685 20 8C20 6.34315 18.6569 5 17 5"/>
                            <path d="M4 15V17C4 18.6569 5.34315 20 7 20H12C13.6569 20 15 18.6569 15 17V15"/>
                        </svg>
                    </div>
                    <h2>Our Journey</h2>
                    <p>Welcome to CafeDelight, where every cup tells a story. Our journey began with a simple dream – to create a cozy space where friends and families can connect over freshly brewed coffee and homemade delicacies.</p>
                    <p>Every sip captures the warmth of cherished moments, while every bite celebrates flavors crafted with love. From the rich aroma of our coffee beans to the comforting ambiance of our café, every detail is designed to delight your senses.</p>
                </div>

                {/* Vision Card */}
                <div className="about-card about-vision">
                    <div className="card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                            <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                        </svg>
                    </div>
                    <h2>Our Vision</h2>
                    <p>At CafeDelight, our mission is to create a welcoming space where everyone feels at home. We are committed to:</p>
                    <ul className="vision-list">
                        <li>Serving the highest quality coffee and freshly prepared treats made with locally sourced ingredients</li>
                        <li>Creating a cozy atmosphere where genuine connections and moments of joy can flourish</li>
                        <li>Supporting our community by collaborating with local artisans and giving back through sustainable practices</li>
                    </ul>
                </div>

                {/* Values Card */}
                <div className="about-card about-values">
                    <div className="card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                            <path d="M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.29"/>
                            <path d="M12 2v20"/>
                        </svg>
                    </div>
                    <h2>Our Values</h2>
                    <p>We believe in creating experiences that matter. Join us in savoring the simple joys of life, one cup and one conversation at a time.</p>
                    <div className="values-grid">
                        <div className="value-item">
                            <span className="value-number">01</span>
                            <h4>Quality</h4>
                            <p>Premium ingredients in every creation</p>
                        </div>
                        <div className="value-item">
                            <span className="value-number">02</span>
                            <h4>Community</h4>
                            <p>Building connections that last</p>
                        </div>
                        <div className="value-item">
                            <span className="value-number">03</span>
                            <h4>Sustainability</h4>
                            <p>Caring for our planet's future</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
