import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Destinations.css';
import { packageService } from '../services/api';

const Destinations = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const categories = ['India', 'International'];

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const data = await packageService.getDestinations();
        setDestinations(data);
      } catch (err) {
        console.error('Failed to load destinations:', err);
      }
    };
    fetchDestinations();
  }, []);

  const getDestCategory = (name) => {
    const international = ['bali', 'dubai', 'malaysia', 'singapore', 'thailand', 'maldives', 'switzerland'];
    return international.includes(name.toLowerCase()) ? 'International' : 'India';
  };

  const getDestTitle = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  return (
    <section className="destinations section">
      <div className="container">
        {categories.map((cat) => (
          <div className="category-group" key={cat}>
            <div className="section-header reveal">
              <h2 className="section-title">
                {cat === 'India' ? 'Premium ' : 'Elite '} 
                <span className="gradient-text">{cat}</span> Escapes
              </h2>
              <p className="section-desc">
                {cat === 'India' 
                  ? 'Discover the royal heritage and hidden gems of the subcontinent.' 
                  : 'Bespoke global journeys for the modern connoisseur.'}
              </p>
            </div>
            
            <div className="destinations-grid">
              {destinations
                .filter(d => getDestCategory(d) === cat)
                .map((dest) => (
                  <div 
                    className="destination-card glass reveal" 
                    key={dest}
                    onClick={() => navigate(`/destination/${dest}`)}
                  >
                    <div className="dest-card-image">
                      <img src={`https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800`} alt={dest} />
                      <div className="dest-card-overlay"></div>
                      <div className="dest-card-content">
                        <div className="dest-tag">{cat}</div>
                        <h3 className="dest-card-name" style={{textTransform: 'capitalize'}}>{getDestTitle(dest)}</h3>
                        <button className="explore-dest-btn">
                          Explore Packages <span className="arrow">→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Destinations;
