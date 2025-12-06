import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function OrganizationEdit() {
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
            <li className="sidebar-nav-item">
              <Link to="/dashboard">Dashboard</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/users">Users</Link>
            </li>

            <li className="sidebar-nav-item active">
              <Link to="/organizations">Organizations</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/contacts">Org Contacts</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/social-media">Org Social Media</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/programs">Programs</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/vulnerabilities">Vulnerabilities</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/triage">Triage</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/bounties">Bounties</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/payments">Payments</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/search">Search</Link>
            </li>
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
            <h1 className="page-title">Edit Contact</h1>

            <div className="card form-card">
              <h2 className="form-title">Contact Information</h2>

              <form>
                <label>Organization ID</label>
                <input type="text" placeholder="Enter Organization ID" />

                <label>Contact Type</label>
                <select>
                  <option>Email</option>
                  <option>Phone</option>
                  <option>LinkedIn</option>
                </select>

                <label>Value</label>
                <input type="text" placeholder="Enter Contact Value" />

                <label>Contact Person</label>
                <input type="text" placeholder="John Doe" />

                <label>Contact Role</label>
                <input type="text" placeholder="Security Lead" />

                <div className="buttons-row">
                  <button type="submit" className="btn-primary">Update Contact</button>

                  {/* Cancel → back to /organizations */}
                  <Link to="/organizations" className="btn-secondary">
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

export default OrganizationEdit;
