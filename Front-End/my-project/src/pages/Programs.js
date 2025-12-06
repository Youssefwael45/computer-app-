/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Programs() {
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
            <li className="sidebar-nav-item" style={{ padding: '10px 20px', fontSize: '0.8rem', color: '#adb5bd' }}>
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
          <header className="top-bar">
            <div className="top-bar-title">
              <i className="fas fa-columns" />
              <h2>Cypher Bug Bounty System</h2>
            </div>
          </header>

          {/* Page Content */}
          <div className="page-content">

            <div className="page-header">
              <div>
                <h1>Programs</h1>
                <p>Manage all bug bounty programs</p>
              </div>

              {/* Create Program */}
              <Link to="/programs/create" className="btn btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} style={{ marginRight: 5 }} fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                Create Program
              </Link>
            </div>

            <div className="card" style={{ padding: 0 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 50 }}>ID</th>
                    <th>Name</th>
                    <th>Organization</th>
                    <th>Status</th>
                    <th>Total Bounties</th>
                    <th>Avg Payout</th>
                    <th>Created</th>
                    <th style={{ width: 100, textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {/* Program 1 */}
                  <tr>
                    <td>1</td>
                    <td>Program Alpha</td>
                    <td>TechCorp</td>
                    <td><span className="badge badge-success">Active</span></td>
                    <td>$10,000</td>
                    <td>$500</td>
                    <td>2024-01-15</td>

                    <td className="actions-cell">
                      {/* Edit */}
                      <Link to="/programs/edit/1" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </Link>

                      {/* Delete Toast */}
                      <a href="#delete-toast-1" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} stroke="#dc3545" strokeWidth={2} fill="none">
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </a>
                    </td>
                  </tr>

                  {/* Program 2 */}
                  <tr>
                    <td>2</td>
                    <td>Program Beta</td>
                    <td>SecureBank</td>
                    <td><span className="badge badge-warning">Draft</span></td>
                    <td>$0</td>
                    <td>$0</td>
                    <td>2024-01-20</td>

                    <td className="actions-cell">
                      <Link to="/programs/edit/2" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </Link>

                      <a href="#delete-toast-2" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </a>
                    </td>
                  </tr>

                </tbody>
              </table>
            </div>

          </div>
        </main>

      </div>

      <div id="delete-toast-1" className="toast">Deleted successfully</div>
      <div id="delete-toast-2" className="toast">Deleted successfully</div>
    </div>
  );
}

export default Programs;
