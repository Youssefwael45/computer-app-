import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Bounties() {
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
              <Link to="/">
                Dashboard
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/users">
                Users
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/organizations">
                Organizations
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/contacts">
                Org Contacts
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/social-media">
                Org Social Media
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/programs">
                Programs
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/vulnerabilities">
                Vulnerabilities
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/triage">
                Triage
              </Link>
            </li>

            <li className="sidebar-nav-item active">
              <Link to="/bounties">
                Bounties
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/payments">
                Payments
              </Link>
            </li>

            <li className="sidebar-nav-item">
              <Link to="/search">
                Search
              </Link>
            </li>
          </nav>
        </aside>

        
        {/* MAIN CONTENT */}
        <main className="main-content">
          <header className="top-bar">
            <div className="top-bar-title">
              <h2>Cypher Bug Bounty System</h2>
            </div>
          </header>

          <div className="page-content">

            {/* HEADER */}
            <div className="page-header">
              <div>
                <h1>Bounties</h1>
                <p>Manage all bounty payments and statuses</p>
              </div>

              <Link to="/bounties/create" className="btn btn-primary">
                Create Bounty
              </Link>
            </div>

            {/* TABLE */}
            <div className="card" style={{padding: 0}}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{width: 50}}>ID</th>
                    <th>Vulnerability ID</th>
                    <th>Researcher</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Payment Date</th>
                    <th style={{width: 100, textAlign: 'center'}}>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {/* Row 1 */}
                  <tr>
                    <td>501</td>

                    <td>
                      <Link to="/vulnerabilities/details/1003" style={{color: 'var(--color-primary)', textDecoration: 'none'}}>
                        #1003
                      </Link>
                    </td>

                    <td>Alice Johnson</td>
                    <td><span className="badge badge-success">$500.00</span></td>
                    <td><span className="badge badge-success">Paid</span></td>
                    <td>2024-11-22</td>

                    <td style={{textAlign: 'center'}}>
                      <Link to="/bounties/details/501" className="btn-icon">
                        View
                      </Link>

                      <Link to="/bounties/edit/501" className="btn-icon">
                        Edit
                      </Link>
                    </td>
                  </tr>


                  {/* Row 2 */}
                  <tr>
                    <td>502</td>

                    <td>
                      <Link to="/vulnerabilities/details/1002" style={{color: 'var(--color-primary)', textDecoration: 'none'}}>
                        #1002
                      </Link>
                    </td>

                    <td>Jane Smith</td>
                    <td><span className="badge badge-warning">$1,500.00</span></td>
                    <td><span className="badge badge-warning">Pending</span></td>
                    <td>N/A</td>

                    <td style={{textAlign: 'center'}}>
                      <Link to="/bounties/details/502" className="btn-icon">
                        View
                      </Link>

                      <Link to="/bounties/edit/502" className="btn-icon">
                        Edit
                      </Link>
                    </td>
                  </tr>

                </tbody>
              </table>
            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default Bounties;
