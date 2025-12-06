import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function TriageCreate() {
  return (
    <div>
      <div className="app-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 14a4 4 0 1 1 4-4A4 4 0 0 1 12 16Z" />
              <path d="M12 12v-4" />
            </svg>
            Cypher Bug Bounty System
          </div>

          <nav className="sidebar-nav">
            <li className="sidebar-nav-item" style={{padding:'10px 20px', color:'#adb5bd', fontSize:'0.8rem'}}>Management</li>

            <li className="sidebar-nav-item"><Link to="/">Dashboard</Link></li>
            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>
            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>
            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>
            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>
            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>
            <li className="sidebar-nav-item"><Link to="/vulnerabilities">Vulnerabilities</Link></li>

            <li className="sidebar-nav-item active">
              <Link to="/triage">Triage</Link>
            </li>

            <li className="sidebar-nav-item"><Link to="/bounties">Bounties</Link></li>
            <li className="sidebar-nav-item"><Link to="/payments">Payments</Link></li>
            <li className="sidebar-nav-item"><Link to="/search">Search</Link></li>
          </nav>
        </aside>

        {/* Main */}
        <main className="main-content">
          <header className="top-bar">
            <div className="top-bar-title">
              <i className="fas fa-columns" />
              <h2>Cypher Bug Bounty System</h2>
            </div>
          </header>

          <div className="content-wrapper">

            <div className="page-header">
              <div className="header-text">
                <h1>Create Triage</h1>
              </div>
            </div>

            <div className="form-container">
              <div className="form-card">
                <h3 className="form-section-title">Triage Assessment</h3>

                {/* FORM */}
                <form>

                  <div className="form-group">
                    <label className="form-label">Vulnerability ID</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select className="form-control form-select">
                      <option>Pending</option>
                      <option>Approved</option>
                      <option>Rejected</option>
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group half-width">
                      <label className="form-label">Assessed Severity</label>
                      <select className="form-control form-select">
                        <option>Medium</option>
                        <option>Low</option>
                        <option>High</option>
                        <option>Critical</option>
                      </select>
                    </div>

                    <div className="form-group half-width">
                      <label className="form-label">Assessed CVSS Score</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Summary</label>
                    <textarea className="form-control" rows={4} />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Recommendation</label>
                    <textarea className="form-control" rows={4} />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn-primary-form">Create Triage</button>

                    {/* CANCEL BUTTON FIXED */}
                    <Link to="/triage" className="btn-secondary-form">
                      Cancel
                    </Link>
                  </div>

                </form>

              </div>
            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default TriageCreate;
