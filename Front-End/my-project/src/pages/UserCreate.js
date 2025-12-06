import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function UserCreate() {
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
            <li className="sidebar-nav-item" style={{ padding: '10px 20px', fontSize: '0.8rem', color: '#adb5bd' }}>
              Management
            </li>

            <li className="sidebar-nav-item"><Link to="/">Dashboard</Link></li>

            <li className="sidebar-nav-item active"><Link to="/users">Users</Link></li>

            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>

            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>

            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>

            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>

            <li className="sidebar-nav-item"><Link to="/vulnerabilities">Vulnerabilities</Link></li>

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

            {/* Header */}
            <div className="page-header">
              <div>
                <h1>Create User</h1>
                <p>Fill out the form to create a new system user or researcher</p>
              </div>

              <Link to="/users" className="btn btn-secondary">
                Back to List
              </Link>
            </div>

            {/* Card */}
            <div className="card">
              <form className="form-grid-full">

                <div className="form-group full-width">
                  <h2 className="card-header">User Details</h2>
                </div>

                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="John" required />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Doe" required />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john.doe@example.com" required />
                </div>

                <div className="form-group">
                  <label>Role</label>
                  <select required>
                    <option>Researcher</option>
                    <option>Triage</option>
                    <option>Admin</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input type="password" placeholder="Enter password" required />
                </div>

                <div className="form-group">
                  <label>Confirm Password</label>
                  <input type="password" placeholder="Confirm password" required />
                </div>

                <div className="form-group full-width">
                  <h2 className="card-header">Security Settings</h2>
                </div>

                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                  <label>Email Verified</label>
                  <label className="switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider" />
                  </label>
                </div>

                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                  <label>Two-Factor Authentication (2FA)</label>
                  <label className="switch">
                    <input type="checkbox" />
                    <span className="slider" />
                  </label>
                </div>

                <div className="form-actions full-width">
                  <button className="btn btn-primary">Create User</button>
                </div>

              </form>
            </div>

          </div>

        </main>

      </div>
    </div>
  );
}

export default UserCreate;
