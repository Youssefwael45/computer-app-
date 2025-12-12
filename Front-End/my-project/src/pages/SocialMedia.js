import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function SocialMedia() {
  const [socialMedia, setSocialMedia] = useState([]);

  // Fetch social media records from backend
  useEffect(() => {
    // Note: Endpoint matches the route we defined earlier
    axios.get("http://localhost:3000/api/orgSocialMedia?id=%")
      .then(response => {
        setSocialMedia(response.data);
      })
      .catch(error => {
        console.error("Error fetching social media records:", error);
      });
  }, []);

  // Delete logic
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this social media link?")) {
      return;
    }
    try {
      await axios.delete(`http://localhost:3000/api/orgSocialMedia?id=${id}`);
      setSocialMedia(socialMedia.filter(item => item.social_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the record.");
    }
  };

  return (
    // Uses the Layout component, so we remove the Sidebar and Top Bar
    <div className="content-wrapper">

      <div className="page-header">
        <div className="header-text">
          <h1>Organization Social Media</h1>
          <p>Manage social media accounts</p>
        </div>

        {/* Create Social Media */}
        <Link to="/social-media/add" className="btn-create">
          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} style={{marginRight:5}}>
             <path d="M12 5v14" />
             <path d="M5 12h14" />
          </svg>
          Add Social Media
        </Link>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Organization ID</th>
              <th>Platform</th>
              <th>URL</th>
              <th style={{textAlign:'center'}}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {socialMedia.length > 0 ? (
              socialMedia.map(item => (
                <tr key={item.social_id}>
                  <td className="text-muted">{item.social_id}</td>
                  {/* Backend sends organization_id. Name requires a JOIN. */}
                  <td className="text-muted">{item.organization_id}</td>
                  <td className="text-muted">{item.platform_name}</td>

                  {/* External link */}
                  <td>
                    <a href={item.url} target="_blank" rel="noreferrer" className="text-blue">
                      {item.url}
                    </a>
                  </td>

                  <td className="actions-cell">
                    <Link to={`/social-media/edit/${item.social_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>

                    <button 
                      onClick={() => handleDelete(item.social_id)}
                      className="btn-icon"
                      style={{background: 'none', border: 'none', cursor: 'pointer', color: '#dc3545'}}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon">
                        <path d="M3 6h18" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4 a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{textAlign: 'center', padding: "15px"}}>
                  No social media records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default SocialMedia;