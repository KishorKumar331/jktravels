import React from 'react';
import './Packages.css';

import ladakhImg from '../assets/ladakh.png';
import keralaImg from '../assets/kerala.png';
import meghalayaImg from '../assets/meghalaya.png';
import sissuImg from '../assets/sissu.png';

const packages = [
  {
    id: 1,
    title: 'Himalayan Glamping',
    location: 'Ladakh',
    price: '$1,800',
    rating: 5.0,
    tag: 'Adventure + Luxury',
    image: ladakhImg
  },
  {
    id: 2,
    title: 'Backwater Romance',
    location: 'Kerala',
    price: '$2,200',
    rating: 4.9,
    tag: 'Honeymoon Special',
    image: keralaImg
  },
  {
    id: 3,
    title: 'Misty Cloud Escape',
    location: 'Meghalaya',
    price: '$1,500',
    rating: 4.8,
    tag: 'Nature Immersion',
    image: meghalayaImg
  },
  {
    id: 4,
    title: 'Alpine Chalet Night',
    location: 'Sissu',
    price: '$2,100',
    rating: 4.9,
    tag: 'Extreme Luxury',
    image: sissuImg
  }
];

const Packages = () => {
  return (
    <section className="packages section" id="destinations">
      <div className="container">
        <h2 className="section-title">Enchanting <span className="gradient-text">Indian Escapes</span></h2>
        <div className="packages-grid">
          {packages.map((pkg) => (
            <div className="package-card glass" key={pkg.id}>
              <div className="package-image">
                <img src={pkg.image} alt={pkg.title} />
                <div className="package-tag">{pkg.tag}</div>
              </div>
              <div className="package-info">
                <div className="package-meta">
                  <span className="location">📍 {pkg.location}</span>
                  <span className="rating">⭐ {pkg.rating}</span>
                </div>
                <h3 className="package-title">{pkg.title}</h3>
                <p className="price-label">Starts from <span className="price">{pkg.price}</span></p>
                <div className="package-footer">
                  <button className="book-btn">Explore Journey</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
