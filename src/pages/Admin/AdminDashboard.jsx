import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { packageService } from '../../services/api';
import './Admin.css';

const AdminDashboard = () => {
  const [destinations, setDestinations] = useState([]);
  const [selectedDest, setSelectedDest] = useState('');
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('adminAuth') !== 'true') {
      navigate('/admin');
    }
    fetchDestinations();
  }, [navigate]);

  const fetchDestinations = async () => {
    try {
      const data = await packageService.getDestinations();
      setDestinations(data);
    } catch (err) {
      console.error('Failed to load destinations:', err);
    }
  };

  const fetchPackages = async (dest) => {
    setLoading(true);
    setError('');
    try {
      const data = await packageService.getAllPackagesForDestination(dest);
      setPackages(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(`Notice: Could not fetch from API for ${dest}. You can still create new packages.`);
      setPackages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDestChange = (dest) => {
    setSelectedDest(dest);
    if (dest) fetchPackages(dest);
  };

  const handleDelete = async (slug) => {
    if (window.confirm(`Are you sure you want to delete ${slug}?`)) {
      try {
        await packageService.deletePackage(selectedDest, slug);
        alert('Package deleted successfully');
        fetchPackages(selectedDest);
      } catch (err) {
        alert('Failed to delete package');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin');
  };

  return (
    <div className="admin-container">
      <div className="container admin-glass">
        <div className="admin-header">
          <div>
            <h2 className="section-title" style={{margin: 0}}>Admin <span className="gradient-text">Dashboard</span></h2>
            <p style={{color: 'rgba(255,255,255,0.4)', marginTop: '5px'}}>Manage your global destination catalog.</p>
          </div>
          <div className="admin-actions-group">
            <Link to="/admin/create" className="btn-primary">+ New Package</Link>
            <button onClick={handleLogout} className="admin-btn-secondary">Logout</button>
          </div>
        </div>

        <div className="admin-form-group" style={{maxWidth: '350px'}}>
          <label>Select Destination to Manage</label>
          <select 
            value={selectedDest} 
            onChange={(e) => handleDestChange(e.target.value)}
          >
            <option value="">-- Choose Destination --</option>
            {destinations.map(d => (
              <option key={d} value={d} style={{textTransform: 'capitalize'}}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
            ))}
          </select>
        </div>

        {loading && <p>Loading packages...</p>}
        {error && <p style={{color: '#d4af37', marginBottom: '20px', fontSize: '0.9rem'}}>⚠️ {error}</p>}

        {selectedDest && !loading && (
          <div className="reveal">
            <h3 style={{marginBottom: '20px'}}>Packages in <span className="gradient-text" style={{textTransform: 'capitalize'}}>{selectedDest}</span></h3>
            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Package Name</th>
                    <th>ID</th>
                    <th>Price</th>
                    <th>Duration</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {packages.length > 0 ? packages.map(pkg => (
                    <tr key={pkg.packageid}>
                      <td><strong>{pkg.packagename}</strong></td>
                      <td style={{opacity: 0.6, fontSize: '0.8rem'}}>{pkg.packageid}</td>
                      <td style={{color: 'var(--primary)', fontWeight: '600'}}>{pkg.sellingprice || pkg.price}</td>
                      <td>{pkg.days}D / {pkg.nights}N</td>
                      <td style={{minWidth: '150px'}}>
                        <Link to={`/admin/edit/${selectedDest}/${pkg.slug}`} className="btn-primary" style={{padding: '6px 15px', fontSize: '0.8rem', marginRight: '10px'}}>Edit</Link>
                        <button onClick={() => handleDelete(pkg.slug)} className="btn-danger">Delete</button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="5" style={{textAlign: 'center', padding: '60px', opacity: 0.5}}>
                        No packages found for this destination. Create the first one!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
