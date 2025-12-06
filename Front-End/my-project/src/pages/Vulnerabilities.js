import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

export default function Vulnerabilities() {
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

            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>

            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>

            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>

            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>

            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>

            <li className="sidebar-nav-item active"><Link to="/vulnerabilities">Vulnerabilities</Link></li>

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

          {/* Page Content */}
          <div className="page-content">

            <div className="page-header">
              <div>
                <h1>Vulnerabilities</h1>
                <p>Manage all reported vulnerabilities</p>
              </div>

              <Link to="/vulnerabilities/create" className="btn btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} style={{marginRight:5}}>
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                New Vulnerability
              </Link>
            </div>

            <div className="card" style={{padding:0}}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{width:50}}>ID</th>
                    <th>Title</th>
                    <th>Severity</th>
                    <th>Status</th>
                    <th>Program</th>
                    <th>Researcher</th>
                    <th>Reported</th>
                    <th style={{width:100,textAlign:'center'}}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  
                  {/* Row 1 */}
                  <tr>
                    <td>1001</td>
                    <td>SQL Injection in Login Form</td>
                    <td><span className="badge badge-danger">Critical</span></td>
                    <td><span className="badge badge-warning">Pending</span></td>
                    <td>Program Alpha</td>
                    <td>John Doe</td>
                    <td>2024-11-20</td>
                    <td className="actions-cell">

                      <Link to="/vulnerabilities/details" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
                          <circle cx={12} cy={12} r={3} />
                        </svg>
                      </Link>

                      <Link to="/vulnerabilities/edit" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </Link>

                      <a href="#delete-vuln-1001" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        </svg>
                      </a>

                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr>
                    <td>1002</td>
                    <td>XSS in User Profile</td>
                    <td><span className="badge badge-warning">High</span></td>
                    <td><span className="badge badge-info">In Progress</span></td>
                    <td>Program Beta</td>
                    <td>Jane Smith</td>
                    <td>2024-11-18</td>
                    <td className="actions-cell">

                      <Link to="/vulnerabilities/details" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
                          <circle cx={12} cy={12} r={3} />
                        </svg>
                      </Link>

                      <Link to="/vulnerabilities/edit" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </Link>

                      <a href="#delete-vuln-1002" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        </svg>
                      </a>

                    </td>
                  </tr>

                  {/* Row 3 */}
                  <tr>
                    <td>1003</td>
                    <td>Missing Rate Limit</td>
                    <td><span className="badge badge-success">Medium</span></td>
                    <td><span className="badge badge-success">Resolved</span></td>
                    <td>Program Gamma</td>
                    <td>Alice Johnson</td>
                    <td>2024-11-15</td>
                    <td className="actions-cell">

                      <Link to="/vulnerabilities/details" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
                          <circle cx={12} cy={12} r={3} />
                        </svg>
                      </Link>

                      <Link to="/vulnerabilities/edit" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </Link>

                      <a href="#delete-vuln-1003" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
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

      {/* Toasts */}
      <div id="delete-vuln-1001" className="toast">Deleted successfully</div>
      <div id="delete-vuln-1002" className="toast">Deleted successfully</div>
      <div id="delete-vuln-1003" className="toast">Deleted successfully</div>
    </div>
  );
}
