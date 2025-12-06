import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Search() {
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
            <li className="sidebar-nav-item" style={{padding:'10px 20px', fontSize:'.8rem', color:'#adb5bd'}}>
              Management
            </li>

            <li className="sidebar-nav-item"><Link to="/">Dashboard</Link></li>
            <li className="sidebar-nav-item"><Link to="/users">Users</Link></li>
            <li className="sidebar-nav-item"><Link to="/organizations">Organizations</Link></li>
            <li className="sidebar-nav-item"><Link to="/contacts">Org Contacts</Link></li>
            <li className="sidebar-nav-item"><Link to="/social-media">Org Social Media</Link></li>
            <li className="sidebar-nav-item"><Link to="/programs">Programs</Link></li>
            <li className="sidebar-nav-item"><Link to="/vulnerabilities">Vulnerabilities</Link></li>
            <li className="sidebar-nav-item"><Link to="/triage">Triage</Link></li>
            <li className="sidebar-nav-item"><Link to="/bounties">Bounties</Link></li>
            <li className="sidebar-nav-item"><Link to="/payments">Payments</Link></li>

            <li className="sidebar-nav-item active">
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
                <h1>Search</h1>
                <p>Search across all entities in the system</p>
              </div>
            </div>

            {/* Search Form */}
            <div className="form-container" style={{maxWidth:'100%'}}>
              <div className="form-card">
                <h3 className="form-section-title">Search Parameters</h3>

                <form>
                  <div className="form-row">
                    <div className="form-group half-width">
                      <label className="form-label">Table</label>
                      <select className="form-control form-select">
                        <option>Users</option>
                        <option>Organizations</option>
                        <option>Vulnerabilities</option>
                        <option>Bounties</option>
                      </select>
                    </div>

                    <div className="form-group half-width">
                      <label className="form-label">Keyword</label>
                      <input type="text" className="form-control" placeholder="e.g., email, name, title" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group half-width">
                      <label className="form-label">Value</label>
                      <input type="text" className="form-control" placeholder="Search term" />
                    </div>

                    <div className="form-group half-width">
                      <label className="form-label">Sort By</label>
                      <select className="form-control form-select">
                        <option>Created Date</option>
                        <option>Name</option>
                        <option>ID</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginTop: 20 }}>
                    <button type="submit" className="btn-primary-form" style={{width:'100%', display:'flex', justifyContent:'center'}}>
                      <i className="fas fa-magnifying-glass" style={{marginRight:8}} /> Search
                    </button>
                  </div>

                </form>
              </div>
            </div>

            {/* Results */}
            <div className="form-container" style={{maxWidth:'100%', marginTop:24}}>
              <div className="form-card">
                <h3 className="form-section-title">Search Results (2 results)</h3>

                <div className="table-container" style={{border:'none', boxShadow:'none'}}>
                  <table className="data-table">
                    <thead style={{backgroundColor:'#f9fafb'}}>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Created</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr>
                        <td className="text-muted">1</td>
                        <td className="text-muted">Sample Result 1</td>
                        <td className="text-muted">2024-01-15</td>
                      </tr>

                      <tr>
                        <td className="text-muted">2</td>
                        <td className="text-muted">Sample Result 2</td>
                        <td className="text-muted">2024-01-20</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

              </div>
            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default Search;
