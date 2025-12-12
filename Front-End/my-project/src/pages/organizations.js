import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Organizations() {
  // --- CONNECTION PART 1: State ---
  const [organizations, setOrganizations] = useState([]);

  // --- CONNECTION PART 2: Getting the Data ---
  useEffect(() => {
    axios.get("http://localhost:3000/api/organization?id=%")
      .then(response => {
        setOrganizations(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the organizations!", error);
      });
  }, []);

  // --- CONNECTION PART 3: Deleting Data ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this organization?")) {
      return;
    }
    try {
      await axios.delete(`http://localhost:3000/api/organization?id=${id}`);
      setOrganizations(organizations.filter(org => org.organization_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the organization.");
    }
  };

  // Helper for status badge colors
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'verified': return 'badge badge-success';
      case 'pending': return 'badge badge-warning';
      case 'rejected': return 'badge badge-danger';
      default: return 'badge';
    }
  };

  return (
    // Uses the Layout component, so we remove the Sidebar and Top Bar
    <div className="page-content">
      
      <div className="page-header">
        <div>
          <h1>Organizations</h1>
          <p>Manage participating organizations</p>
        </div>

        {/* Create Organization */}
        <Link to="/organizations/create" className="btn btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 5 }}>
            <path d="M5 12h14" /><path d="M12 5v14" />
          </svg>
          Create Organization
        </Link>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: 50 }}>ID</th>
              <th>Name</th>
              <th>Legal Name</th>
              <th>Industry</th>
              <th>Country</th>
              <th>City</th>
              <th>Status</th>
              <th>Joined Date</th>
              <th style={{ width: 100, textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {organizations.length > 0 ? (
              // --- CONNECTION PART 4: Displaying the Data ---
              organizations.map(org => (
                <tr key={org.organization_id}>
                  <td>{org.organization_id}</td>
                  <td>{org.name}</td>
                  <td>{org.legal_name}</td>
                  <td>{org.industry}</td>
                  <td>{org.country}</td>
                  <td>{org.city}</td>
                  <td>
                    <span className={getStatusClass(org.verification_status)}>
                      {org.verification_status}
                    </span>
                  </td>
                  {/* Using joined_at based on your schema */}
                  <td>{new Date(org.joined_at).toLocaleDateString()}</td>
                  
                  <td className="actions-cell">
                    {/* Edit Button */}
                    <Link to={`/organizations/edit/${org.organization_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>

                    {/* Delete Button */}
                    <button 
                      className="btn-icon"
                      onClick={() => handleDelete(org.organization_id)}
                      style={{background: 'none', border: 'none', cursor: 'pointer'}}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon">
                        <path d="M3 6h18" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{textAlign: 'center', padding: "15px"}}>
                  No organizations found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Organizations;