import React from 'react';
import './Experiences.css';

const Experiences = () => {
  const experiences = [
    {
      title: "Private Villa Escapes",
      desc: "Secluded boutique villas with personal chefs and infinity pools.",
      img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1200",
      size: "large"
    },
    {
      title: "Himalayan Glamping",
      desc: "Luxury tens under the milky way.",
      img: "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?q=80&w=1200",
      size: "medium"
    },
    {
      title: "Yacht Charters",
      desc: "Sunset cruises in the Arabian Sea.",
      img: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?q=80&w=1200",
      size: "small"
    },
    {
      title: "Wellness Retreats",
      desc: "Ancient Ayurveda meets modern comfort.",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200",
      size: "wide"
    },
    {
      title: "Culinary Trails",
      desc: "Farm-to-table fine dining in heritage palaces.",
      img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200",
      size: "medium"
    }
  ];

  return (
    <section className="experiences container section">
      <div className="section-header">
        <h2 className="section-title serif">Signature <span className="gradient-text">Experiences</span></h2>
        <p className="section-subtitle">Beyond the ordinary, curated just for you.</p>
      </div>

      <div className="bento-grid">
        {experiences.map((exp, index) => (
          <div key={index} className={`bento-item ${exp.size} reveal`}>
            <img src={exp.img} alt={exp.title} className="bento-img" />
            <div className="bento-overlay">
              <h3 className="serif">{exp.title}</h3>
              <p>{exp.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experiences;
