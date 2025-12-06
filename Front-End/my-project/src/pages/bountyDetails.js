import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function BountyDetails() {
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
            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>
            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>
            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>
            <li className="sidebar-nav-item"><Link to="/vulnerabilities">Vulnerabilities</Link></li>
            <li className="sidebar-nav-item"><Link to="/triage">Triage</Link></li>
            <li className="sidebar-nav-item active"><Link to="/bounties">Bounties</Link></li>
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
                <h1>Bounty Payment for #1003 (#501)</h1>
                <p>Paid to <b>Alice Johnson</b> on 2024-11-22</p>
              </div>

              {/* Back to list */}
              <Link to="/bounties" className="btn btn-secondary">
                <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 5}}>
                  <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
                </svg>
                Back to List
              </Link>
            </div>


            {/* GRID */}
            <div className="vulnerability-details-grid">

              {/* LEFT COLUMN */}
              <div className="vulnerability-details-main">

                <div className="card">
                  <div className="card-header">Bounty Information</div>

                  <div className="detail-group">
                    <label>Amount</label>
                    <span className="badge badge-success">$500.00</span>
                  </div>

                  <div className="detail-group">
                    <label>Status</label>
                    <span className="badge badge-success">Paid</span>
                  </div>

                  <div className="detail-group">
                    <label>Vulnerability ID</label>
                    <span>
                      <Link to="/vulnerabilities/details/1003" style={{color: 'var(--color-primary)', textDecoration: 'none'}}>
                        #1003
                      </Link> 
                      (Missing Rate Limit)
                    </span>
                  </div>

                  <div className="detail-group">
                    <label>Researcher</label>
                    <span>Alice Johnson</span>
                  </div>

                  <div className="detail-group">
                    <label>Payment Method</label>
                    <span>PayPal (alice.j@example.com)</span>
                  </div>

                  <div className="detail-group">
                    <label>Transaction ID</label>
                    <span>TX-20241122-501-XYZ</span>
                  </div>
                </div>


                <div className="card">
                  <div className="card-header">Notes</div>
                  <p>
                    Payment processed successfully following the resolution of the vulnerability.
                    Researcher confirmed receipt of funds.
                  </p>
                </div>

              </div>


              {/* RIGHT COLUMN */}
              <div className="vulnerability-details-sidebar">

                <div className="card">
                  <div className="card-header">Actions</div>
                  <div className="action-buttons">
                    <button className="btn btn-primary" disabled>Mark as Paid</button>
                    <button className="btn btn-secondary">Send Receipt</button>
                    <button className="btn btn-danger">Issue Refund</button>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">History</div>
                  <ul className="history-list">
                    
                    <li>
                      <div className="history-item-title">Bounty Approved</div>
                      <div className="history-item-meta">by Admin, 2024-11-21 10:00 UTC</div>
                    </li>

                    <li>
                      <div className="history-item-title">Payment Initiated</div>
                      <div className="history-item-meta">by System, 2024-11-22 09:00 UTC</div>
                    </li>

                    <li>
                      <div className="history-item-title">Payment Confirmed</div>
                      <div className="history-item-meta">by System, 2024-11-22 11:30 UTC</div>
                    </li>

                  </ul>
                </div>

              </div>

            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default BountyDetails;
