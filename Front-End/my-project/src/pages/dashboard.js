import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Dashboard() {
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
            <li className="sidebar-nav-item" style={{padding: '10px 20px', fontSize: '0.8rem', color: '#adb5bd', textTransform: 'uppercase'}}>
              Management
            </li>

            <li className="sidebar-nav-item active">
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

            <li className="sidebar-nav-item">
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

          {/* Page Content */}
          <div className="page-content">

            <div className="page-header">
              <div>
                <h1>Welcome Back, Admin!</h1>
                <p>Overview of the Cypher Bug Bounty System</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="dashboard-grid">

              <div className="card stat-card">
                <div className="stat-header">
                  <div className="stat-title">Total Vulnerabilities</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 14v4" /><path d="M12 6v2" /><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                  </svg>
                </div>
                <div className="stat-value">1,245</div>
                <div className="stat-change positive">+12% from last month</div>
              </div>

              <div className="card stat-card">
                <div className="stat-header">
                  <div className="stat-title">Critical Severity</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1={12} x2={12} y1={9} y2={13} /><line x1={12} x2="12.01" y1={17} y2={17} />
                  </svg>
                </div>
                <div className="stat-value">18</div>
                <div className="stat-change negative">-2% from last month</div>
              </div>

              <div className="card stat-card">
                <div className="stat-header">
                  <div className="stat-title">Total Bounties Paid</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
                    <line x1={12} x2={12} y1={1} y2={23} /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <div className="stat-value">$54,200</div>
                <div className="stat-change positive">+5% from last month</div>
              </div>

              <div className="card stat-card">
                <div className="stat-header">
                  <div className="stat-title">Active Programs</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="stat-value">5</div>
                <div className="stat-change positive">No change</div>
              </div>

            </div>

            {/* Bottom Section */}
            <div className="dashboard-row">

              <div className="card" style={{flex: 2}}>
                <div className="card-header">Recent Activity</div>

                <ul className="activity-list">
                  <li className="activity-item">
                    <div className="activity-details">
                      <div className="activity-title">Vulnerability #1005 Reported</div>
                      <div className="activity-meta">by John Doe in Program Alpha</div>
                    </div>
                    <div className="activity-time">2 min ago</div>
                  </li>

                  <li className="activity-item">
                    <div className="activity-details">
                      <div className="activity-title">Bounty #502 Paid</div>
                      <div className="activity-meta">to Jane Smith ($1,500)</div>
                    </div>
                    <div className="activity-time">1 hour ago</div>
                  </li>

                  <li className="activity-item">
                    <div className="activity-details">
                      <div className="activity-title">User 'Alice' Created</div>
                      <div className="activity-meta">New researcher account</div>
                    </div>
                    <div className="activity-time">4 hours ago</div>
                  </li>

                  <li className="activity-item" style={{borderBottom: 'none'}}>
                    <div className="activity-details">
                      <div className="activity-title">Vulnerability #998 Resolved</div>
                      <div className="activity-meta">in Program Beta</div>
                    </div>
                    <div className="activity-time">1 day ago</div>
                  </li>
                </ul>
              </div>

              <div className="card" style={{flex: 1}}>
                <div className="card-header">Top Programs by Payout</div>

                <ul className="activity-list">

                  <li className="program-item">
                    <div className="program-details">
                      <div className="program-name">Program Alpha</div>
                      <div className="program-reports">120 Reports</div>
                    </div>
                    <div className="program-payout">$25,000</div>
                  </li>

                  <li className="program-item">
                    <div className="program-details">
                      <div className="program-name">Program Gamma</div>
                      <div className="program-reports">85 Reports</div>
                    </div>
                    <div className="program-payout">$15,200</div>
                  </li>

                  <li className="program-item">
                    <div className="program-details">
                      <div className="program-name">Program Beta</div>
                      <div className="program-reports">50 Reports</div>
                    </div>
                    <div className="program-payout">$9,000</div>
                  </li>

                  <li className="program-item" style={{borderBottom: 'none'}}>
                    <div className="program-details">
                      <div className="program-name">Program Delta</div>
                      <div className="program-reports">15 Reports</div>
                    </div>
                    <div className="program-payout">$5,000</div>
                  </li>

                </ul>

              </div>

            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default Dashboard;
