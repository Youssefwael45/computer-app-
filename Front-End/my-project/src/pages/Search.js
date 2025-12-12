import React, { useState } from 'react';
import axios from 'axios';
import '../assets/style.css';

function Search() {
  // State for search parameters
  const [searchParams, setSearchParams] = useState({
    table: 'user', // Default table
    keyword: '',
    keyvalue: '',
    sort: 'desc'
  });

  // State for search results
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  // Handle Search Submit
  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      // Construct the query string
      const { table, keyword, keyvalue, sort } = searchParams;
      const url = `http://localhost:3000/api/search?table=${table}&keyword=${keyword}&keyvalue=${keyvalue}&sort=${sort}`;
      
      const response = await axios.get(url);
      setResults(response.data);
      setHasSearched(true);
    } catch (err) {
      console.error("Search failed:", err);
      alert("Search failed. Check your parameters.");
      setResults([]);
    }
  };

  // Helper to render table headers dynamically based on the selected table
  const renderTableHeaders = () => {
    switch (searchParams.table) {
      case 'user':
        return (
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        );
      case 'program':
        return (
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Visibility</th>
          </tr>
        );
      case 'vulnerability_report':
        return (
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Severity</th>
            <th>Status</th>
          </tr>
        );
      default:
        // Generic fallback
        return (
          <tr>
            <th>ID</th>
            <th>Result Data</th>
          </tr>
        );
    }
  };

  // Helper to render table rows dynamically
  const renderTableRows = () => {
    if (results.length === 0) {
      return (
        <tr>
          <td colSpan="4" style={{textAlign: 'center', padding: '15px'}}>
            No results found.
          </td>
        </tr>
      );
    }

    return results.map((item, index) => {
      // Use 'index' as key if ID is missing (fallback)
      const key = item.id || item.user_id || item.program_id || item.report_id || index;

      switch (searchParams.table) {
        case 'user':
          return (
            <tr key={key}>
              <td>{item.user_id}</td>
              <td>{item.email}</td>
              <td>{item.user_type}</td>
              <td>{item.account_status}</td>
            </tr>
          );
        case 'program':
          return (
            <tr key={key}>
              <td>{item.program_id}</td>
              <td>{item.program_name}</td>
              <td>{item.status}</td>
              <td>{item.visibility}</td>
            </tr>
          );
        case 'vulnerability_report':
          return (
            <tr key={key}>
              <td>{item.report_id}</td>
              <td>{item.title}</td>
              <td>{item.severity}</td>
              <td>{item.status}</td>
            </tr>
          );
        default:
          return (
            <tr key={key}>
              <td>{key}</td>
              <td>{JSON.stringify(item)}</td>
            </tr>
          );
      }
    });
  };

  return (
    // Uses Layout via App.js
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

          <form onSubmit={handleSearch}>
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Table</label>
                <select name="table" className="form-control form-select" value={searchParams.table} onChange={handleChange}>
                  <option value="user">Users</option>
                  <option value="program">Programs</option>
                  <option value="vulnerability_report">Vulnerability Reports</option>
                  <option value="organization">Organizations</option>
                  <option value="bounty">Bounties</option>
                </select>
              </div>

              <div className="form-group half-width">
                <label className="form-label">Column (Keyword)</label>
                <input 
                  type="text" 
                  name="keyword" 
                  className="form-control" 
                  placeholder="e.g. email, user_type, program_name" 
                  value={searchParams.keyword} 
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Value</label>
                <input 
                  type="text" 
                  name="keyvalue" 
                  className="form-control" 
                  placeholder="Search term" 
                  value={searchParams.keyvalue} 
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group half-width">
                <label className="form-label">Sort By</label>
                <select name="sort" className="form-control form-select" value={searchParams.sort} onChange={handleChange}>
                  <option value="asc">Ascending (Oldest First)</option>
                  <option value="desc">Descending (Newest First)</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <button type="submit" className="btn-primary-form" style={{width:'100%', display:'flex', justifyContent:'center'}}>
                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} style={{marginRight:8}}>
                   <circle cx={11} cy={11} r={8} />
                   <path d="M21 21l-4.35-4.35" />
                </svg>
                Search
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* Results */}
      {hasSearched && (
        <div className="form-container" style={{maxWidth:'100%', marginTop:24}}>
          <div className="form-card">
            <h3 className="form-section-title">Search Results ({results.length} results)</h3>

            <div className="table-container" style={{border:'none', boxShadow:'none'}}>
              <table className="data-table">
                <thead style={{backgroundColor:'#f9fafb'}}>
                  {renderTableHeaders()}
                </thead>
                <tbody>
                  {renderTableRows()}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Search;