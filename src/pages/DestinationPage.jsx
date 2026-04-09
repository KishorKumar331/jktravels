import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DestinationPage.css';
import { packageService } from '../services/api';

const DestinationPage = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // We don't have destInfo anymore from a simple list, so we use name directly
  const destInfo = { name: name.toLowerCase(), image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6' };

  useEffect(() => {
    const fetchPackages = async () => {
      setLoading(true);
      try {
        const data = await packageService.getDestinationSummaries(name);
        setPackages(data);
      } catch {
        setError('Failed to load packages for this destination.');
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [name]);

  if (loading) return <div className="admin-container">Loading amazing experiences...</div>;
  if (error) return <div className="admin-container">{error}</div>;

  return (
    <div className="destination-page">
      <div className="dest-header">
        <img src={destInfo?.image || 'https://images.unsplash.com/photo-1540541338287-41700207dee6'} alt={name} className="dest-header-img" />
        <div className="dest-header-overlay"></div>
        <div className="container dest-header-content">
          <h1 className="dest-title" style={{ textTransform: 'capitalize' }}>{name}</h1>
          <p className="dest-subtitle">Explore our handpicked collection of {packages.length} premium packages.</p>
        </div>
      </div>

      <section className="packages-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Available <span className="gradient-text">Packages</span></h2>
            <p className="section-desc">Handpicked elite experiences for the discerning traveler.</p>
          </div>
          <div className="packages-grid">
            {packages.map((pkg) => {
              const packageImage = pkg.itinerary?.[1]?.activityimages?.[1] || 'https://images.unsplash.com/photo-1540541338287-41700207dee6';
              const displayPrice = pkg.sellingprice || pkg.baseprice;
              const formattedPrice = displayPrice ? parseInt(displayPrice).toLocaleString('en-IN') : '0';

              return (
                <div className="package-card glass reveal" key={pkg.slug}>
                  <div className="package-image">
                    <img src={packageImage} alt={pkg.packagetitle || pkg.packagename} />
                    <div className="package-duration-tag">
                      <span className="icon">🕒</span> {pkg.days}D / {pkg.nights}N
                    </div>
                    <div className="package-rating">
                      <span className="star">★</span> {pkg.rating || 4.9}
                    </div>
                  </div>
                  <div className="package-info">
                    <div className="package-top">
                      <span className="package-location">📍 {pkg.destination.charAt(0).toUpperCase() + pkg.destination.slice(1)}</span>
                      <span className="package-type">{pkg.category || 'Luxury Elite'}</span>
                    </div>
                    <h3 className="package-title">{pkg.packagetitle || pkg.packagename}</h3>
                    <div className="package-action">
                      <div className="package-price">
                        <span className="price-from">Starting at</span>
                        <span className="price-value">₹{formattedPrice}</span>
                      </div>
                      <button className="view-details-btn" onClick={() => navigate(`/package/${pkg.slug}`)}>
                        Explore Itinerary
                        <span className="arrow">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DestinationPage;
