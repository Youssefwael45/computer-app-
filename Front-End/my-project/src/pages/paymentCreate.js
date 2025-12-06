import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function PaymentCreate() {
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

            <li className="sidebar-nav-item">
              <Link to="/bounties">Bounties</Link>
            </li>

            <li className="sidebar-nav-item active">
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
                <h1>Create Payment</h1>
              </div>
            </div>

            <div className="form-container">
              <div className="form-card">

                <h3 className="form-section-title">Payment Information</h3>

                {/* FORM (No HTML redirect now) */}
                <form>

                  <div className="form-group">
                    <label htmlFor="bountyId" className="form-label">Bounty ID</label>
                    <input type="text" id="bountyId" className="form-control" />
                  </div>

                  <div className="form-row">
                    <div className="form-group half-width">
                      <label htmlFor="amount" className="form-label">Amount</label>
                      <input type="text" id="amount" className="form-control" />
                    </div>

                    <div className="form-group half-width">
                      <label htmlFor="currency" className="form-label">Currency</label>
                      <select id="currency" className="form-control form-select">
                        <option>USD</option>
                        <option>EUR</option>
                        <option>GBP</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="paymentMethod" className="form-label">Payment Method</label>
                    <select id="paymentMethod" className="form-control form-select">
                      <option disabled selected>Select method</option>
                      <option>Bank Transfer</option>
                      <option>PayPal</option>
                      <option>Crypto Wallet</option>
                      <option>Wise</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="accountDetails" className="form-label">Account Details</label>
                    <textarea id="accountDetails" className="form-control" rows={4}></textarea>
                  </div>

                  <div className="form-row">
                    <div className="form-group half-width">
                      <label htmlFor="txnRef" className="form-label">Transaction Reference</label>
                      <input type="text" id="txnRef" className="form-control" />
                    </div>

                    <div className="form-group half-width">
                      <label htmlFor="status" className="form-label">Payment Status</label>
                      <select id="status" className="form-control form-select">
                        <option>Pending</option>
                        <option>Completed</option>
                        <option>Failed</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="notes" className="form-label">Notes</label>
                    <textarea id="notes" className="form-control" rows={4}></textarea>
                  </div>

                  <div className="form-actions">

                    <button type="submit" className="btn-primary-form">
                      Create Payment
                    </button>

                    {/* Cancel → Back to /payments */}
                    <Link to="/payments" className="btn-secondary-form">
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

export default PaymentCreate;
