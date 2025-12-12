import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function UserCreate() {
  const navigate = useNavigate();

  // State matches the 'user' table columns
  const [formData, setFormData] = useState({
    email: '',
    password_hash: '',
    user_type: 'RESEARCHER', // Default
    account_status: 'active',
    email_verified: 1, // 1 = true, 0 = false
    two_factor_enabled: 0
  });

  // Handle Text/Select Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Checkbox/Switch Changes (Convert boolean to 1/0 for DB)
  const handleCheckboxChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.checked ? 1 : 0 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/user', formData);
      navigate('/users'); // Go back to list on success
    } catch (err) {
      console.error("Failed to create user:", err);
      alert("Could not create user. Check console for details.");
    }
  };

  return (
    // Uses Layout, so we only render the page content
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Create User</h1>
          <p>Fill out the form to create a new system user</p>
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
              placeholder="john.doe@example.com" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* Role / User Type */}
          <div className="form-group">
            <label>Role</label>
            <select name="user_type" value={formData.user_type} onChange={handleChange} required>
              <option value="RESEARCHER">Researcher</option>
              <option value="ORGANIZATION_MEMBER">Organization Member</option>
              <option value="STAFF">Staff</option>
            </select>
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password_hash" 
              placeholder="Enter password" 
              value={formData.password_hash} 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* Account Status */}
          <div className="form-group">
            <label>Account Status</label>
            <select name="account_status" value={formData.account_status} onChange={handleChange}>
              <option value="active">Active</option>
              <option value="pending_verification">Pending Verification</option>
              <option value="suspended">Suspended</option>
              <option value="banned">Banned</option>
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
            <button type="submit" className="btn btn-primary">Create User</button>
          </div>

        </form>
      </div>

    </div>
  );
}

export default UserCreate;