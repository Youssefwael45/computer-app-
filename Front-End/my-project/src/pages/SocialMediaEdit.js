import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function SocialMediaEdit() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get the ID from the URL

  // State matches 'organization_social_media' table columns
  const [formData, setFormData] = useState({
    organization_id: '',
    platform_name: '',
    url: ''
  });

  // 1. Fetch existing data
  useEffect(() => {
    // Note: Matches the route defined in your backend
    axios.get(`http://localhost:3000/api/orgSocialMedia?id=${id}`)
      .then(response => {
        // Backend returns an array, take the first item
        if (response.data && response.data.length > 0) {
          setFormData(response.data[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch social media data:", err);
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
      await axios.put(`http://localhost:3000/api/orgSocialMedia?id=${id}`, formData);
      navigate('/social-media'); // Go back to list on success
    } catch (err) {
      console.error("Failed to update record:", err);
      alert("Could not update the social media link.");
    }
  };

  return (
    // Uses Layout, so we only render the content
    <div className="content-wrapper">
      <div className="page-header">
        <div className="header-text">
          <h1>Edit Social Media (ID: {id})</h1>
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
                value={formData.url} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">
                Update Social Media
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

export default SocialMediaEdit;