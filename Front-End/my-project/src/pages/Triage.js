import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Triage() {
  const [triageRecords, setTriageRecords] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/triage?id=%")
      .then(response => {
        setTriageRecords(response.data);
      })
      .catch(error => {
        console.error("Error fetching triage records:", error);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this triage record?")) {
      return;
    }
    try {
      await axios.delete(`http://localhost:3000/api/triage?id=${id}`);
      setTriageRecords(triageRecords.filter(record => record.triage_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the triage record.");
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved': return 'badge badge-green';
      case 'pending': return 'badge badge-yellow';
      case 'rejected': return 'badge badge-red';
      default: return 'badge';
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': case 'high': return 'badge badge-red';
      case 'medium': return 'badge badge-yellow';
      case 'low': case 'informational': return 'badge badge-green';
      default: return 'badge';
    }
  };

  return (
    <div className="content-wrapper">

      <div className="page-header">
        <div className="header-text">
          <h1>Triage</h1>
          <p>Review and assess vulnerabilities</p>
        </div>

        <Link to="/triage/create" className="btn-create">
          {/* Fixed "Plus" Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} style={{marginRight:5}}>
             <path d="M12 5v14" />
             <path d="M5 12h14" />
          </svg>
          Create Triage
        </Link>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Report ID</th>
              <th>Status</th>
              <th>Severity</th>
              <th>CVSS</th>
              <th>Triaged Date</th>
              <th className="actions-col" style={{textAlign: 'center'}}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {triageRecords.length > 0 ? (
              triageRecords.map(record => (
                <tr key={record.triage_id}>
                  <td className="text-muted">{record.triage_id}</td>
                  <td className="font-bold">
                    <Link to={`/vulnerabilities/details/${record.report_id}`} style={{textDecoration: 'none', color: 'inherit'}}>
                      #{record.report_id}
                    </Link>
                  </td>
                  <td>
                    <span className={getStatusClass(record.status)}>
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <span className={getSeverityClass(record.severity_assessed)}>
                      {record.severity_assessed}
                    </span>
                  </td>
                  <td className="text-muted">{record.cvss_score_assessed}</td>
                  <td className="text-muted">{new Date(record.triaged_at).toLocaleDateString()}</td>

                  <td className="actions-cell">
                    {/* Fixed "Edit" Icon */}
                    <Link to={`/triage/edit/${record.triage_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>

                    {/* Fixed "Delete" Icon */}
                    <button 
                      onClick={() => handleDelete(record.triage_id)}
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
                <td colSpan="7" style={{textAlign: 'center', padding: "15px"}}>
                  No triage records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Triage;