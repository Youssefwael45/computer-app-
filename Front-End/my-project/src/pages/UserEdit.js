import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function UserEdit() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get user ID from URL

  // State matches the 'user' table columns
  const [formData, setFormData] = useState({
    email: '',
    user_type: '',
    account_status: '',
    email_verified: 0,
    two_factor_enabled: 0
  });

  // 1. Fetch existing user data
  useEffect(() => {
    axios.get(`http://localhost:3000/api/user?id=${id}`)
      .then(response => {
        // Backend returns an array, take the first item
        if (response.data && response.data.length > 0) {
          setFormData(response.data[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch user data:", err);
      });
  }, [id]);

  // 2. Handle Text/Select Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Handle Switch/Checkbox Changes
  const handleCheckboxChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.checked ? 1 : 0 });
  };

  // 4. Submit Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/user?id=${id}`, formData);
      navigate('/users'); // Go back to list on success
    } catch (err) {
      console.error("Failed to update user:", err);
      alert("Could not update the user.");
    }
  };

  return (
    // Uses Layout, so we only render the page content
    <div className="content-wrapper">
      
      <div className="page-header">
        <div>
          <h1>Edit User (ID: {id})</h1>
          <p>Modify the details of this user</p>
        </div>

        <Link to="/users" className="btn btn-secondary">
          Back to List
        </Link>
      </div>

      <div className="card">
        <form className="form-grid-full" onSubmit={handleSubmit}>

          <div className="form-group full-width">
            <h2 className="card-header">User Details</h2>
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* Role */}
          <div className="form-group">
            <label>Role</label>
            <select name="user_type" value={formData.user_type} onChange={handleChange} required>
              <option value="RESEARCHER">Researcher</option>
              <option value="ORGANIZATION_MEMBER">Organization Member</option>
              <option value="STAFF">Staff</option>
            </select>
          </div>

          {/* Account Status */}
          <div className="form-group">
            <label>Account Status</label>
            <select name="account_status" value={formData.account_status} onChange={handleChange} required>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="banned">Banned</option>
              <option value="pending_verification">Pending Verification</option>
            </select>
          </div>

          <div className="form-group full-width">
            <h2 className="card-header">Security Settings</h2>
          </div>

          {/* Email Verified Switch */}
          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
            <label>Email Verified</label>
            <label className="switch">
              <input 
                type="checkbox" 
                name="email_verified"
                checked={formData.email_verified === 1} 
                onChange={handleCheckboxChange} 
              />
              <span className="slider" />
            </label>
          </div>

          {/* 2FA Switch */}
          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
            <label>Two-Factor Authentication (2FA)</label>
            <label className="switch">
              <input 
                type="checkbox" 
                name="two_factor_enabled"
                checked={formData.two_factor_enabled === 1} 
                onChange={handleCheckboxChange} 
              />
              <span className="slider" />
            </label>
          </div>

          <div className="form-actions full-width">
            <button type="submit" className="btn btn-primary">Update User</button>
          </div>

        </form>
      </div>

    </div>
  );
}

export default UserEdit;