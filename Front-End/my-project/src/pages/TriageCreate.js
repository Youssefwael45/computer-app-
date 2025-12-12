import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function TriageCreate() {
  const navigate = useNavigate();

  // State matches 'triage' table columns
  const [formData, setFormData] = useState({
    report_id: '', // Required FK
    reviewer_id: '', // Staff ID doing the triage
    status: 'pending',
    severity_assessed: 'medium',
    cvss_score_assessed: '',
    summary: '',
    recommendation: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/triage', formData);
      navigate('/triage'); // Go back to list on success
    } catch (err) {
      console.error("Failed to create triage record:", err);
      alert("Could not create triage record. Ensure Report ID is valid.");
    }
  };

  return (
    // Uses Layout, so we only render the content
    <div className="content-wrapper">

      <div className="page-header">
        <div className="header-text">
          <h1>Create Triage</h1>
        </div>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h3 className="form-section-title">Triage Assessment</h3>

          <form onSubmit={handleSubmit}>

            <div className="form-row">
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Report ID (Vulnerability)</label>
                <input 
                  type="number" 
                  name="report_id" 
                  className="form-control"
                  value={formData.report_id} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Reviewer ID (Staff)</label>
                <input 
                  type="number" 
                  name="reviewer_id" 
                  className="form-control"
                  value={formData.reviewer_id} 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select 
                name="status" 
                className="form-control form-select" 
                value={formData.status} 
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="in_review">In Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="duplicate">Duplicate</option>
                <option value="needs_info">Needs Info</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Assessed Severity</label>
                <select 
                  name="severity_assessed" 
                  className="form-control form-select" 
                  value={formData.severity_assessed} 
                  onChange={handleChange}
                >
                  <option value="informational">Informational</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              <div className="form-group half-width">
                <label className="form-label">Assessed CVSS Score</label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="0" 
                  max="10" 
                  name="cvss_score_assessed" 
                  className="form-control" 
                  placeholder="e.g. 7.5"
                  value={formData.cvss_score_assessed} 
                  onChange={handleChange} 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Summary</label>
              <textarea 
                name="summary" 
                className="form-control" 
                rows={4} 
                value={formData.summary} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Recommendation</label>
              <textarea 
                name="recommendation" 
                className="form-control" 
                rows={4} 
                value={formData.recommendation} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">Create Triage</button>

              <Link to="/triage" className="btn-secondary-form">
                Cancel
              </Link>
            </div>

          </form>

        </div>
      </div>

    </div>
  );
}

export default TriageCreate;