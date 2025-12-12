import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function OrganizationEdit() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get Organization ID from URL

  // State matches the 'organization' table columns
  const [formData, setFormData] = useState({
    owner_user_id: '',
    name: '',
    legal_name: '',
    industry: '',
    country: '',
    city: '',
    address: '',
    verification_status: '',
    is_active: 1
  });

  // 1. Fetch existing organization data
  useEffect(() => {
    axios.get(`http://localhost:3000/api/organization?id=${id}`)
      .then(response => {
        // Backend returns an array, take the first item
        if (response.data && response.data.length > 0) {
          setFormData(response.data[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch organization data:", err);
      });
  }, [id]);

  // 2. Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Submit Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/organization?id=${id}`, formData);
      navigate('/organizations'); // Go back to list on success
    } catch (err) {
      console.error("Failed to update organization:", err);
      alert("Could not update the organization.");
    }
  };

  return (
    // Uses Layout, so we only render the page content
    <div className="page-content">
      
      <div className="page-header">
        <div>
          <h1>Edit Organization (ID: {id})</h1>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Organization Information</h3>

        <form className="form-grid" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Owner User ID</label>
            <input 
              type="number" 
              name="owner_user_id" 
              value={formData.owner_user_id} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Organization Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Legal Name</label>
            <input 
              type="text" 
              name="legal_name" 
              value={formData.legal_name} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>Industry</label>
            <select name="industry" value={formData.industry} onChange={handleChange}>
              <option value="">Select Industry</option>
              <option value="Technology">Technology</option>
              <option value="Finance">Finance</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Government">Government</option>
              <option value="Retail">Retail</option>
            </select>
          </div>

          <div className="form-group">
            <label>Country</label>
            <input 
              type="text" 
              name="country" 
              value={formData.country} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input 
              type="text" 
              name="city" 
              value={formData.city} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <input 
              type="text" 
              name="address" 
              value={formData.address} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="verification_status" value={formData.verification_status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="form-actions full-width">
            <button type="submit" className="btn btn-primary">Update Organization</button>
            
            <Link to="/organizations" className="btn btn-secondary">
              Cancel
            </Link>
          </div>

        </form>
      </div>

    </div>
  );
}

export default OrganizationEdit;