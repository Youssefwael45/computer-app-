import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function ContactCreate() {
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
            <li className="sidebar-nav-item" style={{padding: '10px 20px', fontSize: '0.8rem', color: '#adb5bd', textTransform: 'uppercase'}}>Management</li>

            <li className="sidebar-nav-item"><Link to="/">Dashboard</Link></li>
            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>
            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>

            <li className="sidebar-nav-item active">
              <Link to="/contacts">Org Contacts</Link>
            </li>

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
            <h1 style={{fontWeight: 700, marginBottom: 20}}>Add Contact</h1>

            <div className="card" style={{maxWidth: 800}}>
              <h2 className="card-header">Contact Information</h2>

              <form>
                <div className="form-group">
                  <label>Organization ID</label>
                  <input type="text" placeholder="Enter organization ID" />
                </div>

                <div className="form-group">
                  <label>Contact Type</label>
                  <select>
                    <option>Email</option>
                    <option>Phone</option>
                    <option>WhatsApp</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Value</label>
                  <input type="text" placeholder="Enter the contact value" />
                </div>

                <div className="form-group">
                  <label>Contact Person</label>
                  <input type="text" placeholder="Enter the contact person name" />
                </div>

                <div className="form-group">
                  <label>Contact Role</label>
                  <input type="text" placeholder="Enter the role" />
                </div>

                <div className="form-actions" style={{marginTop: 30}}>
                  <button type="submit" className="btn btn-primary" style={{width: 250}}>
                    Add Contact
                  </button>

                  {/* Cancel → back to contacts */}
                  <Link to="/contacts" className="btn btn-secondary" style={{marginLeft: 15}}>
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

export default ContactCreate;
