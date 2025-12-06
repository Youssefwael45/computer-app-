import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function BountiesEdit() {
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

            <li className="sidebar-nav-item">
              <Link to="/">Dashboard</Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/users">Users</Link>
            </li>

            <li className="sidebar-nav-item">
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

            <li className="sidebar-nav-item active">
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

          <div className="content-wrapper">

            <div className="page-header">
              <div className="header-text">
                <h1>Edit Bounty</h1>
              </div>
            </div>

            <div className="form-container">
              <div className="form-card">

                <h3 className="form-section-title">Bounty Information</h3>

                {/* FORM (React handles submit) */}
                <form>

                  <div className="form-group">
                    <label htmlFor="vulnId" className="form-label">Vulnerability ID</label>
                    <input type="text" id="vulnId" className="form-control" defaultValue="" />
                  </div>

                  <div className="form-row">

                    <div className="form-group" style={{flex: 1}}>
                      <label htmlFor="bountyAmount" className="form-label">Bounty Amount</label>
                      <input type="text" id="bountyAmount" className="form-control" defaultValue="" />
                    </div>

                    <div className="form-group" style={{flex: 1}}>
                      <label htmlFor="bonusAmount" className="form-label">Bonus Amount</label>
                      <input type="text" id="bonusAmount" className="form-control" defaultValue="" />
                    </div>

                    <div className="form-group" style={{flex: 1}}>
                      <label htmlFor="taxDeduction" className="form-label">Tax Deduction</label>
                      <input type="text" id="taxDeduction" className="form-control" defaultValue="" />
                    </div>

                  </div>

                  <div className="form-row">

                    <div className="form-group" style={{flex: 1}}>
                      <label htmlFor="currency" className="form-label">Currency</label>
                      <select id="currency" className="form-control form-select" defaultValue="USD">
                        <option>USD</option>
                        <option>EUR</option>
                        <option>GBP</option>
                        <option>BTC</option>
                      </select>
                    </div>

                    <div className="form-group" style={{flex: 1}}>
                      <label htmlFor="status" className="form-label">Payment Status</label>
                      <select id="status" className="form-control form-select" defaultValue="Pending">
                        <option>Pending</option>
                        <option>Paid</option>
                        <option>Processing</option>
                        <option>Cancelled</option>
                      </select>
                    </div>

                  </div>

                  <div className="form-group">
                    <label htmlFor="notes" className="form-label">Notes</label>
                    <textarea id="notes" className="form-control" rows={4}></textarea>
                  </div>

                  <div className="form-actions">

                    <button type="submit" className="btn-primary-form">Update Bounty</button>

                    {/* Cancel → Back to /bounties */}
                    <Link to="/bounties" className="btn-secondary-form">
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

export default BountiesEdit;
