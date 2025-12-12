import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function VulnerabilitiesCreate() {
  const navigate = useNavigate();

  // State matches the 'vulnerability_report' table columns
  const [formData, setFormData] = useState({
    program_id: '',      // Required FK
    researcher_id: '',   // Required FK
    title: '',
    description: '',
    steps_to_reproduce: '',
    severity: 'medium',
    cvss_score: '',
    impact: '',
    cve_id: '',
    status: 'submitted', // Default status
    exploit_code: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // NOTE: Using '/api/Report' to match your working backend route
      await axios.post('http://localhost:3000/api/Report', formData);
      navigate('/vulnerabilities'); // Go back to list on success
    } catch (err) {
      console.error("Failed to submit report:", err);
      alert("Could not submit report. Ensure Program ID and Researcher ID are valid.");
    }
  };

  return (
    // Uses Layout, so we only render the content
    <div className="content-wrapper">
      <div className="page-header">
        <div className="header-text">
          <h1>Submit Vulnerability Report</h1>
        </div>
      </div>

      <div className="form-container">
        <form className="card form-container" onSubmit={handleSubmit}>
          
          {/* --- IDs Section (Required) --- */}
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label className="form-label">Program ID</label>
              <input 
                type="number" 
                name="program_id" 
                className="form-control" 
                value={formData.program_id} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label className="form-label">Researcher ID</label>
              <input 
                type="number" 
                name="researcher_id" 
                className="form-control" 
                value={formData.researcher_id} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <label className="form-label">Title</label>
          <input 
            type="text" 
            name="title" 
            className="form-input" 
            value={formData.title} 
            onChange={handleChange} 
            required 
          />

          <label className="form-label">Description</label>
          <textarea 
            name="description" 
            className="form-textarea" 
            value={formData.description} 
            onChange={handleChange} 
            required 
          />

          <label className="form-label">Steps to Reproduce</label>
          <textarea 
            name="steps_to_reproduce" 
            className="form-textarea" 
            value={formData.steps_to_reproduce} 
            onChange={handleChange} 
            required 
          />

          <div className="form-row">
            <div className="form-group half-width">
              <label className="form-label">Severity</label>
              <select 
                name="severity" 
                className="form-select" 
                value={formData.severity} 
                onChange={handleChange} 
                required
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div className="form-group half-width">
              <label className="form-label">CVSS Score</label>
              <input 
                type="number" 
                step="0.1" 
                name="cvss_score" 
                className="form-input" 
                value={formData.cvss_score} 
                onChange={handleChange} 
              />
            </div>
          </div>

          <label className="form-label">Impact</label>
          <textarea 
            name="impact" 
            className="form-textarea" 
            value={formData.impact} 
            onChange={handleChange} 
          />

          <label className="form-label">CVE ID</label>
          <input 
            type="text" 
            name="cve_id" 
            className="form-input" 
            placeholder="CVE-2024-XXXXX" 
            value={formData.cve_id} 
            onChange={handleChange} 
          />

          <label className="form-label">Status</label>
          <select 
            name="status" 
            className="form-select" 
            value={formData.status} 
            onChange={handleChange}
          >
            <option value="submitted">Submitted</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>

          <label className="form-label">Proof of Concept / Exploit Code</label>
          <textarea 
            name="exploit_code" 
            className="form-textarea" 
            value={formData.exploit_code} 
            onChange={handleChange} 
          />

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Submit Report</button>

            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate('/vulnerabilities')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VulnerabilitiesCreate;