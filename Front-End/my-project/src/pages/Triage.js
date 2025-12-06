import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Triage() {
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
            <li className="sidebar-nav-item" style={{padding:'10px 20px', color:'#adb5bd', fontSize:'0.8rem'}}>Management</li>

            <li className="sidebar-nav-item"><Link to="/">Dashboard</Link></li>
            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>
            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>
            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>
            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>
            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>
            <li className="sidebar-nav-item"><Link to="/vulnerabilities">Vulnerabilities</Link></li>

            <li className="sidebar-nav-item active">
              <Link to="/triage">Triage</Link>
            </li>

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

          <div className="content-wrapper">

            <div className="page-header">
              <div className="header-text">
                <h1>Triage</h1>
                <p>Review and assess vulnerabilities</p>
              </div>

              <Link to="/triage/create" className="btn-create">
                <i className="fas fa-plus" /> Create Triage
              </Link>
            </div>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Vulnerability</th>
                    <th>Status</th>
                    <th>Severity</th>
                    <th>CVSS</th>
                    <th>Triaged</th>
                    <th className="actions-col">Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {/* Row 1 */}
                  <tr>
                    <td className="text-muted">1</td>
                    <td className="font-bold">VUL-001</td>
                    <td><span className="badge badge-green">Approved</span></td>
                    <td><span className="badge badge-red">Critical</span></td>
                    <td className="text-muted">9.5</td>
                    <td className="text-muted">2024-01-15</td>

                    <td className="actions-cell">
                      <Link to="/triage/edit" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </Link>

                      <a className="btn-icon" href="#delete1">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </a>
                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr>
                    <td className="text-muted">2</td>
                    <td className="font-bold">VUL-002</td>
                    <td><span className="badge badge-yellow">Pending</span></td>
                    <td><span className="badge badge-red">High</span></td>
                    <td className="text-muted">7.8</td>
                    <td className="text-muted">2024-01-20</td>

                    <td className="actions-cell">
                      <Link to="/triage/edit" className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </Link>

                      <a className="btn-icon" href="#delete2">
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

      {/* Toasts */}
      <div id="delete1" className="toast">Deleted successfully</div>
      <div id="delete2" className="toast">Deleted successfully</div>

    </div>
  );
}

export default Triage;
