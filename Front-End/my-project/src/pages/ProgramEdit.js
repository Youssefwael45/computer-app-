import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function ProgramEdit() {
  return (
    <div>
      <div className="app-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: '#007bff' }}>
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 14a4 4 0 1 1 4-4A4 4 0 0 1 12 16Z" />
              <path d="M12 12v-4" />
            </svg>
            Cypher Bug Bounty System
          </div>

          <nav className="sidebar-nav">
            <li className="sidebar-nav-item" style={{ padding: '10px 20px', fontSize: '0.8rem', color: '#adb5bd', textTransform: 'uppercase' }}>
              Management
            </li>

            <li className="sidebar-nav-item"><Link to="/">Dashboard</Link></li>
            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>
            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>
            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>
            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>

            <li className="sidebar-nav-item active">
              <Link to="/programs">Programs</Link>
            </li>

            <li className="sidebar-nav-item"><Link to="/vulnerabilities">Vulnerabilities</Link></li>
            <li className="sidebar-nav-item"><Link to="/triage">Triage</Link></li>
            <li className="sidebar-nav-item"><Link to="/bounties">Bounties</Link></li>
            <li className="sidebar-nav-item"><Link to="/payments">Payments</Link></li>
            <li className="sidebar-nav-item"><Link to="/search">Search</Link></li>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">

          {/* Header */}
          <header className="header">
            <h2 className="header-title" style={{ fontWeight: 700 }}>Cypher Bug Bounty System</h2>
          </header>

          {/* Page */}
          <div className="page-content">

            <div className="page-header">
              <h1>Edit Program</h1>
            </div>

            <div className="card">
              <h3 className="card-title">Program Information</h3>

              <form>

                <div className="form-group">
                  <label>Program Name</label>
                  <input type="text" defaultValue="Program Alpha" />
                </div>

                <div className="form-group">
                  <label>Program Slug</label>
                  <input type="text" defaultValue="program-alpha" />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea rows={5} defaultValue={"Bug bounty program for TechCorp web applications."} />
                </div>

                <div className="form-group">
                  <label>Reward Policy</label>
                  <textarea rows={5} defaultValue={"Rewards depend on severity and impact. Duplicate reports may receive reduced value."} />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Min Reward</label>
                    <input type="number" defaultValue={100} />
                  </div>

                  <div className="form-group">
                    <label>Max Reward</label>
                    <input type="number" defaultValue={5000} />
                  </div>

                  <div className="form-group">
                    <label>Currency</label>
                    <select>
                      <option selected>USD</option>
                      <option>EUR</option>
                      <option>GBP</option>
                      <option>SAR</option>
                      <option>EGP</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Status</label>
                    <select>
                      <option selected>Active</option>
                      <option>Draft</option>
                      <option>Paused</option>
                      <option>Archived</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Visibility</label>
                    <select>
                      <option selected>Public</option>
                      <option>Private</option>
                      <option>Invite Only</option>
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">Save Changes</button>

                  {/* Cancel button → React Router */}
                  <Link to="/programs" className="btn btn-secondary">
                    Cancel
                  </Link>
                </div>

              </form>
            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default ProgramEdit;
