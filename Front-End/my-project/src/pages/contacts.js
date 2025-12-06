import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Contacts() {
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

            {/* Page Header */}
            <div className="page-header">
              <div>
                <h1>Organization Contacts</h1>
                <p>Manage organization contact information</p>
              </div>

              {/* Add Contact */}
              <Link to="/contacts/create" className="btn btn-primary">
                + Add Contact
              </Link>
            </div>


            {/* Table */}
            <div className="card" style={{padding: 0}}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Organization</th>
                    <th>Type</th>
                    <th>Value</th>
                    <th>Contact Person</th>
                    <th>Role</th>
                    <th style={{textAlign: 'center'}}>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {/* Row 1 */}
                  <tr>
                    <td>1</td>
                    <td>TechCorp</td>
                    <td>EMAIL</td>
                    <td>security@techcorp.com</td>
                    <td>John Doe</td>
                    <td>Security Lead</td>
                    <td className="actions-cell">

                      {/* Edit */}
                      <Link to="/contacts/edit/1" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </Link>

                      {/* Delete (still anchor because it's not navigation) */}
                      <a href="#delete-toast-1" className="btn-icon delete-contact">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon">
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4 a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </a>

                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr>
                    <td>2</td>
                    <td>SecureBank</td>
                    <td>PHONE</td>
                    <td>+1-555-0123</td>
                    <td>Jane Smith</td>
                    <td>CISO</td>
                    <td className="actions-cell">

                      {/* Edit */}
                      <Link to="/contacts/edit/2" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </Link>

                      {/* Delete */}
                      <a href="#delete-toast-2" className="btn-icon delete-contact">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon">
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4 a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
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

      {/* Toast messages (not navigation) */}
      <div id="delete-toast-1" className="toast">Deleted successfully</div>
      <div id="delete-toast-2" className="toast">Deleted successfully</div>
    </div>
  );
}

export default Contacts;
