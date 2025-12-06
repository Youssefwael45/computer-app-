import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function OrganizationCreate() {
  return (
    <div>
      <div className="app-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{color: '#007bff'}}>
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 14a4 4 0 1 1 4-4A4 4 0 0 1 12 16Z" />
              <path d="M12 12v-4" />
            </svg>
            Cypher Bug Bounty System
          </div>

          <nav className="sidebar-nav">
            <li className="sidebar-nav-item" style={{padding: "10px 20px", fontSize: ".8rem", color: "#adb5bd", textTransform: "uppercase"}}>Management</li>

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
            <div className="page-header">
              <div>
                <h1>Create Organization</h1>
                <p>Fill the form to add a new organization</p>
              </div>

              {/* Back to list -> React Router */}
              <Link to="/organizations" className="btn btn-secondary">
                Back to List
              </Link>
            </div>

            <div className="card">
              <form className="form-grid">

                <div className="form-group">
                  <label>Organization Name</label>
                  <input type="text" placeholder="e.g., TechCorp" />
                </div>

                <div className="form-group">
                  <label>Legal Name</label>
                  <input type="text" placeholder="e.g., TechCorp Inc." />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="contact@techcorp.com" />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input type="text" placeholder="+1 555 123 4567" />
                </div>

                <div className="form-group">
                  <label>Industry</label>
                  <select>
                    <option>Select Industry</option>
                    <option>Technology</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                    <option>Government</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Country</label>
                  <input type="text" placeholder="USA" />
                </div>

                <div className="form-group full-width">
                  <label>Address</label>
                  <input type="text" placeholder="City, Street, Postal code" />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select>
                    <option>Pending</option>
                    <option>Verified</option>
                    <option>Inactive</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Date Joined</label>
                  <input type="date" defaultValue="2024-11-25" />
                </div>

                <div className="form-actions full-width">
                  <button className="btn btn-primary">Save Organization</button>
                </div>

              </form>
            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default OrganizationCreate;
