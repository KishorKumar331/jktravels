import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PackageDetails.css';
import { packageService } from '../services/api';

const PackageDetails = () => {
  const { id } = useParams(); // This is the slug
  const navigate = useNavigate();
  const [currentPkg, setCurrentPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Helper to render text with **highlights**
  const renderText = (text) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <span key={i} className="highlight">{part.slice(2, -2)}</span>;
      }
      return part;
    });
  };

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await packageService.getPackageDetails(id);
        setCurrentPkg(data);
      } catch (err) {
        setError('Package details not found.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <div className="admin-container">Loading your dream itinerary...</div>;
  if (error || !currentPkg) return <div className="admin-container">{error || 'Something went wrong.'}</div>;

  return (
    <div className="package-details">
      <div className="pkg-header">
        <img 
          src={currentPkg.headerimg || currentPkg.herobanners?.landscape || 'https://images.unsplash.com/photo-1540541338287-41700207dee6'} 
          alt={currentPkg.packagename} 
          className="pkg-header-img" 
        />
        <div className="pkg-header-overlay"></div>
        <div className="container pkg-header-content">
          <div className="pkg-badge">{currentPkg.days} Days / {currentPkg.nights} Nights</div>
          <h1 className="pkg-title">{currentPkg.packagename}</h1>
          <div className="pkg-meta-top">
            <p className="pkg-dest" style={{textTransform: 'capitalize'}}>📍 {currentPkg.destination}</p>
            <div className="pkg-rating-chip">★ {currentPkg.rating || 4.9}</div>
          </div>
          <div className="pkg-quick-info">
            <div className="info-item">
              <span className="label">Investment</span>
              <span className="value primary">{currentPkg.sellingprice || currentPkg.baseprice}</span>
            </div>
            <div className="info-item">
              <span className="label">Category</span>
              <span className="value">{currentPkg.category || 'Luxury'}</span>
            </div>
          </div>
        </div>
      </div>

      <section className="itinerary-section section">
        <div className="container">
          <div className="details-layout">
            <div className="itinerary-column">
              <h2 className="section-title text-left">Your <span className="gradient-text">Journey</span></h2>
              <div className="itinerary-timeline">
                {currentPkg.itinerary && currentPkg.itinerary.map((item, index) => (
                  <div className="timeline-item glass reveal" key={index}>
                    <div className="timeline-day">Day {item.day}</div>
                    <div className="timeline-content">
                      <h3 className="timeline-activity">{item.daytitle || item.activityname}</h3>
                      <p className="timeline-desc">{renderText(item.descriptions)}</p>
                      
                      {item.activityimages && item.activityimages.length > 0 && (
                        <div className="timeline-gallery" style={{display: 'flex', gap: '10px', marginTop: '15px', overflowX: 'auto', paddingBottom: '10px'}}>
                          {item.activityimages.map((img, i) => (
                            <img 
                              src={img} 
                              alt={`Day ${item.day} activity ${i+1}`} 
                              key={i} 
                              style={{width: '200px', height: '120px', objectFit: 'cover', borderRadius: '12px', flexShrink: 0}}
                            />
                          ))}
                        </div>
                      )}

                      {item.hotel?.hotelname && (
                        <p className="timeline-stay" style={{marginTop: '10px', opacity: 0.8}}>🏠 Stay: {item.hotel.hotelname}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="inquiry-column">
              <div className="inquiry-card glass reveal">
                <h3>Plan This Trip</h3>
                <p>Speak to our travel experts for a personalized experience.</p>
                <form className="inquiry-form">
                  <input type="text" placeholder="Full Name" />
                  <input type="email" placeholder="Email Address" />
                  <input type="tel" placeholder="Phone Number" />
                  <textarea placeholder="Message (Optional)"></textarea>
                  <button className="btn-primary" type="button">Request Callback</button>
                </form>
              </div>

              <div className="inclusions-card glass reveal" style={{marginTop: '30px', padding: '30px'}}>
                <h4 className="gradient-text" style={{marginBottom: '15px'}}>Inclusions</h4>
                <ul style={{listStyle: 'none', padding: 0}}>
                  {currentPkg.inclusionlist && currentPkg.inclusionlist.map((inc, i) => (
                    <li key={i} style={{marginBottom: '8px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)'}}>✓ {inc}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PackageDetails;
