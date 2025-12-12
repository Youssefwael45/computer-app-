import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function ProgramsCreate() {
  const navigate = useNavigate();

  // State matches the 'program' table columns
  const [formData, setFormData] = useState({
    organization_id: '',
    owner_id: '',
    program_name: '',
    program_slug: '',
    description: '',
    policy: '', // Required by DB
    reward_policy: '',
    min_reward: '',
    max_reward: '',
    currency: 'USD',
    status: 'draft',
    visibility: 'private',
    submission_limit_per_day: 10,
    is_negotiation_enabled: 1,
    requires_nda: 0
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/program', formData);
      navigate('/programs'); // Go back to list on success
    } catch (err) {
      console.error("Failed to create program:", err);
      // Helpful error message if slug is duplicate
      if (err.response && err.response.status === 409) {
        alert("Error: A program with this slug already exists.");
      } else {
        alert("Could not create program. Ensure Organization ID and Owner ID are correct.");
      }
    }
  };

  return (
    // Uses Layout, so we only render the page content
    <div className="page-content">
      <div className="page-header">
        <h1>Create Program</h1>
      </div>

      <div className="card">
        <h3 className="card-title">Program Information</h3>

        <form onSubmit={handleSubmit}>

          {/* --- IDs Section --- */}
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Organization ID</label>
              <input 
                type="number" name="organization_id" className="form-control"
                value={formData.organization_id} onChange={handleChange} required 
              />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Owner ID (User ID)</label>
              <input 
                type="number" name="owner_id" className="form-control"
                value={formData.owner_id} onChange={handleChange} required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Program Name</label>
            <input 
              type="text" name="program_name" placeholder="e.g. Bug Bounty 2025"
              value={formData.program_name} onChange={handleChange} required 
            />
          </div>

          <div className="form-group">
            <label>Program Slug (Unique URL)</label>
            <input 
              type="text" name="program_slug" placeholder="e.g. bug-bounty-2025"
              value={formData.program_slug} onChange={handleChange} required 
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description" rows={4} placeholder="Describe the program..."
              value={formData.description} onChange={handleChange} required 
            />
          </div>

          <div className="form-group">
            <label>Policy</label>
            <textarea 
              name="policy" rows={4} placeholder="Rules of engagement..."
              value={formData.policy} onChange={handleChange} required 
            />
          </div>

          <div className="form-group">
            <label>Reward Policy (Optional)</label>
            <textarea 
              name="reward_policy" rows={3} placeholder="Details about rewards..."
              value={formData.reward_policy} onChange={handleChange} 
            />
          </div>

          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Min Reward</label>
              <input 
                type="number" name="min_reward" 
                value={formData.min_reward} onChange={handleChange} 
              />
            </div>

            <div className="form-group" style={{flex: 1}}>
              <label>Max Reward</label>
              <input 
                type="number" name="max_reward" 
                value={formData.max_reward} onChange={handleChange} 
              />
            </div>

            <div className="form-group" style={{flex: 1}}>
              <label>Currency</label>
              <select name="currency" value={formData.currency} onChange={handleChange}>
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
                <option>EGP</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="form-group" style={{flex: 1}}>
              <label>Visibility</label>
              <select name="visibility" value={formData.visibility} onChange={handleChange}>
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="invite_only">Invite Only</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Create Program</button>
            <Link to="/programs" className="btn btn-secondary">
              Cancel
            </Link>
          </div>

        </form>
      </div>

    </div>
  );
}

export default ProgramsCreate;