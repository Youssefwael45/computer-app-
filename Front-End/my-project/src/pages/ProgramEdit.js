import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function ProgramEdit() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get program ID from URL

  // State matches 'program' table columns
  const [formData, setFormData] = useState({
    organization_id: '',
    owner_id: '',
    program_name: '',
    program_slug: '',
    description: '',
    policy: '',
    reward_policy: '',
    min_reward: '',
    max_reward: '',
    currency: 'USD',
    status: '',
    visibility: ''
  });

  // 1. Fetch existing program data
  useEffect(() => {
    axios.get(`http://localhost:3000/api/program?id=${id}`)
      .then(response => {
        // Backend returns an array, take the first item
        if (response.data && response.data.length > 0) {
          setFormData(response.data[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch program data:", err);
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
      await axios.put(`http://localhost:3000/api/program?id=${id}`, formData);
      navigate('/programs'); // Go back to list on success
    } catch (err) {
      console.error("Failed to update program:", err);
      alert("Could not update the program.");
    }
  };

  return (
    // Uses Layout, so we only render the page content
    <div className="page-content">

      <div className="page-header">
        <h1>Edit Program (ID: {id})</h1>
      </div>

      <div className="card">
        <h3 className="card-title">Program Information</h3>

        <form onSubmit={handleSubmit}>

          {/* Context Fields (IDs) */}
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Organization ID</label>
              <input 
                type="number" 
                name="organization_id" 
                className="form-control"
                value={formData.organization_id} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Owner ID</label>
              <input 
                type="number" 
                name="owner_id" 
                className="form-control"
                value={formData.owner_id} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Program Name</label>
            <input 
              type="text" 
              name="program_name" 
              value={formData.program_name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Program Slug</label>
            <input 
              type="text" 
              name="program_slug" 
              value={formData.program_slug} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description" 
              rows={4} 
              value={formData.description} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Policy</label>
            <textarea 
              name="policy" 
              rows={4} 
              value={formData.policy} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Reward Policy</label>
            <textarea 
              name="reward_policy" 
              rows={3} 
              value={formData.reward_policy} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Min Reward</label>
              <input 
                type="number" 
                name="min_reward" 
                value={formData.min_reward} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-group">
              <label>Max Reward</label>
              <input 
                type="number" 
                name="max_reward" 
                value={formData.max_reward} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-group">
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
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="paused">Paused</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="form-group">
              <label>Visibility</label>
              <select name="visibility" value={formData.visibility} onChange={handleChange}>
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="invite_only">Invite Only</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Save Changes</button>

            <Link to="/programs" className="btn btn-secondary">
              Cancel
            </Link>
          </div>

        </form>
      </div>

    </div>
  );
}

export default ProgramEdit;