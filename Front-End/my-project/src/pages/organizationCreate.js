import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function OrganizationCreate() {
  const navigate = useNavigate();

  // State matches the 'organization' table columns
  const [formData, setFormData] = useState({
    owner_user_id: '', // Required Foreign Key
    name: '',
    legal_name: '',
    industry: '',
    country: '',
    city: '',
    address: '',
    verification_status: 'pending',
    is_active: 1
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/organization', formData);
      navigate('/organizations'); // Go back to list on success
    } catch (err) {
      console.error("Failed to create organization:", err);
      alert("Could not create organization. Ensure Owner ID exists.");
    }
  };

  return (
    // Uses Layout, so we only render the page content
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Create Organization</h1>
          <p>Fill the form to add a new organization</p>
        </div>

        <Link to="/organizations" className="btn btn-secondary">
          Back to List
        </Link>
      </div>

      <div className="card">
        <form className="form-grid" onSubmit={handleSubmit}>

          {/* Owner ID (Required FK) */}
          <div className="form-group">
            <label>Owner User ID</label>
            <input 
              type="number" 
              name="owner_user_id" 
              placeholder="User ID of the owner" 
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
              placeholder="e.g., TechCorp" 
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
              placeholder="e.g., TechCorp Inc." 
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
              placeholder="USA" 
              value={formData.country} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input 
              type="text" 
              name="city" 
              placeholder="San Francisco" 
              value={formData.city} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <input 
              type="text" 
              name="address" 
              placeholder="Street, Postal code" 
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
            <button type="submit" className="btn btn-primary">Save Organization</button>
          </div>

        </form>
      </div>

    </div>
  );
}

export default OrganizationCreate;