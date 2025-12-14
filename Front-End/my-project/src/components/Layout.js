import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import '../assets/style.css';

function Layout() {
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
            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>
            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>
            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>
            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>
            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>
            <li className="sidebar-nav-item"><Link to="/vulnerabilities">Vulnerabilities</Link></li>
            <li className="sidebar-nav-item"><Link to="/triage">Triage</Link></li>
            <li className="sidebar-nav-item"><Link to="/bounties">Bounties</Link></li>
            <li className="sidebar-nav-item"><Link to="/payments">Payments</Link></li>
            <li className="sidebar-nav-item"><Link to="/search">Search</Link></li>
            <li className="sidebar-nav-item"><Link to="/dashboard">Dashboard</Link></li>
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

          {/* This Outlet is where your page content (e.g., Contacts, Users) will be shown */}
          <Outlet />

        </main>
      </div>
    </div>
  );
}

export default Layout;