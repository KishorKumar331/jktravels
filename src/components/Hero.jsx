import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-video-container">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="hero-video"
          poster="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070"
        >
          <source src="https://player.vimeo.com/external/494191494.sd.mp4?s=3827bc528ae47690623a4991fab860298a417578&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
      </div>
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <h1 className="hero-title serif">
          Experience <span className="gradient-text italic">Extraordinary</span> Journeys
        </h1>
        <p className="hero-subtitle">
          Curating bespoke luxury escapes to India's most mystical corners. 
          Where heritage meets hospitality.
        </p>
        
        <div className="search-bar glass">
          <div className="search-group">
            <label>Destination</label>
            <input type="text" placeholder="Where do you want to go?" />
          </div>
          <div className="search-group">
            <label>Travel Date</label>
            <input type="date" />
          </div>
          <div className="search-group">
            <label>Travelers</label>
            <input type="text" placeholder="Add travelers" />
          </div>
          <button className="btn-primary search-btn">Explore Now</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
