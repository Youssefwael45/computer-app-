import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function SocialMediaAdds() {
  const navigate = useNavigate();

  // State matches 'organization_social_media' table columns
  const [formData, setFormData] = useState({
    organization_id: '', // Required Foreign Key
    platform_name: 'Twitter', // Default selection
    url: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/orgSocialMedia', formData);
      navigate('/social-media'); // Go back to list on success
    } catch (err) {
      console.error("Failed to create social media link:", err);
      alert("Could not create record. Ensure Organization ID exists.");
    }
  };

  return (
    // Uses Layout, so we only render the content
    <div className="content-wrapper">
      <div className="page-header">
        <div className="header-text">
          <h1>Add Social Media</h1>
        </div>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h3 className="form-section-title">Social Media Information</h3>

          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label className="form-label">Organization ID</label>
              <input 
                type="number" 
                name="organization_id" 
                className="form-control"
                placeholder="Enter Organization ID"
                value={formData.organization_id} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Platform</label>
              <select 
                name="platform_name" 
                className="form-control form-select" 
                value={formData.platform_name} 
                onChange={handleChange}
              >
                <option value="Twitter">Twitter</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
                <option value="GitHub">GitHub</option>
                <option value="Website">Website</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">URL</label>
              <input 
                type="text" 
                name="url" 
                className="form-control" 
                placeholder="https://" 
                value={formData.url} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">
                Add Social Media
              </button>

              <Link to="/social-media" className="btn-secondary-form">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>

    </div>
  );
}

export default SocialMediaAdds;