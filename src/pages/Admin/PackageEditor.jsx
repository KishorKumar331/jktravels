import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { packageService } from '../../services/api';
import './Admin.css';

const PackageEditor = () => {
  const { dest, slug } = useParams();
  const navigate = useNavigate();
  const isEdit = !!slug;

  const [destinations, setDestinations] = useState([]);
  const [formData, setFormData] = useState({
// ... rest of state
    destination: dest || '',
    slug: slug || '',
    packagename: '',
    packagetitle: '',
    category: 'Friends/Group',
    days: 1,
    nights: 0,
    baseprice: '',
    sellingprice: '',
    rating: '4.5',
    inclusionlist: '',
    exclusionlist: '',
    itinerary: []
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('adminAuth') !== 'true') {
      navigate('/admin');
    }
    fetchDestinations();
    if (isEdit) {
      loadPackage();
    }
  }, [isEdit, navigate]);

  const loadPackage = async () => {
    setLoading(true);
    try {
      const data = await packageService.getPackageRaw(dest, slug);
      setFormData({
        ...data,
        inclusionlist: Array.isArray(data.inclusionlist) ? data.inclusionlist.join('\n') : data.inclusionlist || '',
        exclusionlist: Array.isArray(data.exclusionlist) ? data.exclusionlist.join('\n') : data.exclusionlist || '',
        itinerary: data.itinerary || []
      });
    } catch {
      alert('Failed to load package details');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const fetchDestinations = async () => {
    try {
      const data = await packageService.getDestinations();
      setDestinations(data);
    } catch {
      console.error('Failed to load destinations');
    }
  };

  const addItemToItinerary = () => {
    setFormData(prev => ({
      ...prev,
      itinerary: [...prev.itinerary, { 
        day: prev.itinerary.length + 1, 
        daytitle: '', 
        descriptions: '', 
        activityname: '', 
        activityimages: '',
        hotel: { hotelname: '' } 
      }]
    }));
  };

  const updateItineraryItem = (index, field, value) => {
    const newItinerary = [...formData.itinerary];
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      newItinerary[index][parent] = { ...newItinerary[index][parent], [child]: value };
    } else {
      newItinerary[index][field] = value;
    }
    setFormData(prev => ({ ...prev, itinerary: newItinerary }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!formData.destination || !formData.slug) {
        alert('Destination and Slug are required');
        return;
      }

      const payload = {
        ...formData,
        inclusionlist: formData.inclusionlist.split('\n').filter(i => i.trim()),
        exclusionlist: formData.exclusionlist.split('\n').filter(i => i.trim()),
        itinerary: formData.itinerary.map(item => ({
          ...item,
          activityimages: typeof item.activityimages === 'string' 
            ? item.activityimages.split('\n').filter(img => img.trim())
            : item.activityimages
        }))
      };

      await packageService.savePackage(payload, isEdit);
      alert(`Package ${isEdit ? 'updated' : 'created'} successfully!`);
      navigate('/admin/dashboard');
    } catch (err) {
      alert('Error saving package: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) return <div className="admin-container">Loading...</div>;

  return (
    <div className="admin-container">
      <div className="container admin-glass reveal">
        <div className="admin-header">
          <h2 className="section-title">{isEdit ? 'Edit' : 'Create'} <span className="gradient-text">Package</span></h2>
          <button onClick={() => navigate('/admin/dashboard')} className="admin-btn-secondary">Back to Dashboard</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
            <div className="left-col">
              <div className="admin-form-group">
                <label>Destination</label>
                <select 
                  name="destination" 
                  value={formData.destination} 
                  onChange={handleInputChange}
                  disabled={isEdit}
                  required
                >
                  <option value="">-- Select --</option>
                  {destinations.map(d => (
                    <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
                  ))}
                </select>
              </div>

              <div className="admin-form-group">
                <label>Slug (URL Identifier - e.g., bali-luxury-trip)</label>
                <input 
                  type="text" 
                  name="slug" 
                  value={formData.slug} 
                  onChange={handleInputChange}
                  disabled={isEdit}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Package Display Name</label>
                <input 
                  type="text" 
                  name="packagename" 
                  value={formData.packagename} 
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Full Marketing Title</label>
                <input 
                  type="text" 
                  name="packagetitle" 
                  value={formData.packagetitle} 
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="right-col">
              <div style={{display: 'flex', gap: '15px'}}>
                <div className="admin-form-group" style={{flex: 1}}>
                  <label>Days</label>
                  <input type="number" name="days" value={formData.days} onChange={handleInputChange} />
                </div>
                <div className="admin-form-group" style={{flex: 1}}>
                  <label>Nights</label>
                  <input type="number" name="nights" value={formData.nights} onChange={handleInputChange} />
                </div>
              </div>

              <div style={{display: 'flex', gap: '15px'}}>
                <div className="admin-form-group" style={{flex: 1}}>
                  <label>Base Price</label>
                  <input type="text" name="baseprice" value={formData.baseprice} onChange={handleInputChange} />
                </div>
                <div className="admin-form-group" style={{flex: 1}}>
                  <label>Selling Price</label>
                  <input type="text" name="sellingprice" value={formData.sellingprice} onChange={handleInputChange} />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Rating (e.g., 4.9)</label>
                <input type="text" name="rating" value={formData.rating} onChange={handleInputChange} />
              </div>
            </div>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '20px'}}>
            <div className="admin-form-group">
              <label>Inclusions (One per line)</label>
              <textarea 
                rows="5" 
                name="inclusionlist" 
                value={formData.inclusionlist} 
                onChange={handleInputChange}
              ></textarea>
            </div>
            <div className="admin-form-group">
              <label>Exclusions (One per line)</label>
              <textarea 
                rows="5" 
                name="exclusionlist" 
                value={formData.exclusionlist} 
                onChange={handleInputChange}
              ></textarea>
            </div>
          </div>

          <div className="itinerary-section" style={{marginTop: '40px'}}>
            <div className="admin-header">
              <h3>Itinerary <span className="gradient-text">Planner</span></h3>
              <button type="button" onClick={addItemToItinerary} className="btn-primary" style={{padding: '8px 20px'}}>+ Add Day</button>
            </div>

            {formData.itinerary.map((item, index) => (
              <div key={index} className="itinerary-item-editor reveal">
                <div className="day-header">
                  <div className="day-label">Day {index + 1}</div>
                  <input 
                    className="day-title-input"
                    placeholder="Day Title (e.g. Arrival in Bali)"
                    value={item.daytitle}
                    onChange={(e) => updateItineraryItem(index, 'daytitle', e.target.value)}
                  />
                </div>
                
                <div className="admin-form-group">
                  <label>Activity Description (Use **text** to highlight)</label>
                  <textarea 
                    placeholder="Describe the schedule and highlight key moments..."
                    value={item.descriptions}
                    rows="4"
                    onChange={(e) => updateItineraryItem(index, 'descriptions', e.target.value)}
                  ></textarea>
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                  <div className="admin-form-group">
                    <label>Activity Image Links (One per line)</label>
                    <textarea 
                      placeholder="Paste image URLs here..."
                      value={Array.isArray(item.activityimages) ? item.activityimages.join('\n') : item.activityimages}
                      rows="3"
                      onChange={(e) => updateItineraryItem(index, 'activityimages', e.target.value)}
                    ></textarea>
                  </div>
                  <div className="admin-form-group">
                    <label>Stay / Hotel Name</label>
                    <input 
                      placeholder="e.g. Luxury Resort & Spa" 
                      value={item.hotel?.hotelname || ''}
                      style={{marginTop: '0'}}
                      onChange={(e) => updateItineraryItem(index, 'hotel.hotelname', e.target.value)}
                    />
                  </div>
                </div>
                
                <button 
                  type="button" 
                  className="btn-danger" 
                  onClick={() => {
                    const newItin = formData.itinerary.filter((_, i) => i !== index);
                    setFormData(prev => ({...prev, itinerary: newItin}));
                  }}
                >
                  Remove Day {index + 1}
                </button>
              </div>
            ))}
          </div>

          <button type="submit" className="btn-primary" style={{marginTop: '40px', width: '100%', padding: '15px'}} disabled={loading}>
            {loading ? 'Saving Changes...' : (isEdit ? 'Update Package' : 'Create Package')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PackageEditor;
