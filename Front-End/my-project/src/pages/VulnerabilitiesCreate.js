import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/style.css';

function VulnerabilitiesCreate() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="app-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
              <path d="M12 16a4 4 0 1 1 4-4" />
              <path d="M12 12V8" />
            </svg>
            Cypher Bug Bounty System
          </div>

          <nav className="sidebar-nav">
            <li className="sidebar-nav-item" style={{padding:'10px 20px',fontSize:'.8rem',color:'#adb5bd'}}>Management</li>

            <li className="sidebar-nav-item"><Link to="/">Dashboard</Link></li>
            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>
            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>
            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>
            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>
            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>
            <li className="sidebar-nav-item active"><Link to="/vulnerabilities">Vulnerabilities</Link></li>
            <li className="sidebar-nav-item"><Link to="/triage">Triage</Link></li>
            <li className="sidebar-nav-item"><Link to="/bounties">Bounties</Link></li>
            <li className="sidebar-nav-item"><Link to="/payments">Payments</Link></li>
            <li className="sidebar-nav-item"><Link to="/search">Search</Link></li>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <header className="top-bar">
            <div className="top-bar-title">
              <i className="fas fa-columns" />
              <h2>Cypher Bug Bounty System</h2>
            </div>
          </header>

          <div className="page-content">
            <form className="card form-container">
              <h1>Vulnerability Details</h1>

              <label htmlFor="title">Title</label>
              <input type="text" className="form-input" id="title" required />

              <label htmlFor="description">Description</label>
              <textarea className="form-textarea" id="description" required />

              <label htmlFor="steps">Steps to Reproduce</label>
              <textarea className="form-textarea" id="steps" required />

              <label htmlFor="severity">Severity</label>
              <select className="form-select" id="severity" required>
                <option value="">Select severity</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>

              <label htmlFor="cvss">CVSS Score</label>
              <input type="text" className="form-input" id="cvss" />

              <label htmlFor="impact">Impact</label>
              <textarea className="form-textarea" id="impact" />

              <label htmlFor="cve">CVE ID</label>
              <input type="text" className="form-input" id="cve" placeholder="CVE-2024-XXXXX" />

              <label htmlFor="status">Status</label>
              <select className="form-select" id="status" required>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>

              <label htmlFor="poc">Proof of Concept / Exploit Code</label>
              <textarea className="form-textarea" id="poc" />

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Submit Report</button>

                {/* Cancel Button → React Router */}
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
        </main>

      </div>
    </div>
  );
}

export default VulnerabilitiesCreate;
