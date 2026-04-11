import React from 'react';
import './Features.css';

const features = [
  {
    title: 'Expert Guides',
    description: 'Our local experts ensure you experience the heart of every destination.',
    icon: '🌍'
  },
  {
    title: 'Best Price Guarantee',
    description: 'Luxury travel doesn\'t have to be expensive. We find the best deals for you.',
    icon: '💰'
  },
  {
    title: '24/7 Support',
    description: 'We\'re with you every step of the way, wherever you are in the world.',
    icon: '📞'
  },
  {
    title: 'Tailored Itineraries',
    description: 'Every trip is unique. We customize everything to your preferences.',
    icon: '✈️'
  }
];

const Features = () => {
  return (
    <section className="features section" id="about">
      <div className="container">
        <h2 className="section-title">Why Choose <span className="gradient-text">Holidays Solution</span></h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card glass" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
