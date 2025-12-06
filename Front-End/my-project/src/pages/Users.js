import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Users() {
  return (
    <div>
      <div className="app-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
              <path d="M12 16a4 4 0 1 1 4-4" />
              <path d="M12 12V8" />
            </svg>
            Cypher Bug Bounty System
          </div>

          <nav className="sidebar-nav">

            <li className="sidebar-nav-item" style={{padding:'10px 20px',fontSize:'.8rem',color:'#adb5bd'}}>Management</li>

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

        {/* Main content */}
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
                <h1>Users</h1>
                <p>Manage system users and researchers</p>
              </div>

              <Link to="/users/create" className="btn btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} style={{marginRight:5}}>
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                Create User
              </Link>
            </div>

            <div className="card" style={{padding:0}}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{width:50}}>ID</th>
                    <th>Email</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Verified</th>
                    <th>2FA</th>
                    <th>Created</th>
                    <th style={{width:100,textAlign:'center'}}>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {/* Row 1 */}
                  <tr>
                    <td>1</td>
                    <td>john@example.com</td>
                    <td>Researcher</td>
                    <td><span className="badge badge-success">Active</span></td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>2024-01-15</td>
                    <td style={{textAlign:'center'}}>
                      <Link to="/users/edit" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} className="table-action-icon edit">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </Link>

                      <a href="#delete-toast-1" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} className="table-action-icon delete">
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                          <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                        </svg>
                      </a>
                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr>
                    <td>2</td>
                    <td>jane@example.com</td>
                    <td>Admin</td>
                    <td><span className="badge badge-success">Active</span></td>
                    <td>✓</td>
                    <td>X</td>
                    <td>2024-01-10</td>
                    <td style={{textAlign:'center'}}>
                      <Link to="/users/edit" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} className="table-action-icon edit">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </Link>

                      <a href="#delete-toast-2" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} className="table-action-icon delete">
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                          <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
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

export default Users;
