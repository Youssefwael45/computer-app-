import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

export default function Vulnerabilities() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // --- FIXED URL: Changed from '/vulnerabilityReport' to '/Report' ---
    // This matches your working Postman request
    axios.get("http://localhost:3000/api/Report?id=%")
      .then(response => {
        setReports(response.data);
      })
      .catch(error => {
        console.error("Error fetching reports:", error);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }
    try {
      // --- FIXED URL HERE TOO ---
      await axios.delete(`http://localhost:3000/api/Report?id=${id}`);
      setReports(reports.filter(report => report.report_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the report.");
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'resolved': return 'badge badge-success';
      case 'in_progress': return 'badge badge-info';
      case 'pending': return 'badge badge-warning';
      case 'rejected': case 'duplicate': return 'badge badge-danger';
      default: return 'badge';
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'badge badge-danger';
      case 'high': return 'badge badge-warning';
      case 'medium': return 'badge badge-success';
      default: return 'badge badge-secondary';
    }
  };

  return (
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
              <th>Program ID</th>
              <th>Researcher ID</th>
              <th>Reported</th>
              <th style={{width:100,textAlign:'center'}}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {reports.length > 0 ? (
              reports.map(report => (
                <tr key={report.report_id}>
                  <td>{report.report_id}</td>
                  <td>{report.title}</td>
                  <td><span className={getSeverityClass(report.severity)}>{report.severity}</span></td>
                  <td><span className={getStatusClass(report.status)}>{report.status}</span></td>
                  <td>{report.program_id}</td>
                  <td>{report.researcher_id}</td>
                  <td>{new Date(report.submitted_at).toLocaleDateString()}</td>
                  
                  <td className="actions-cell">
                    <Link to={`/vulnerabilities/edit/${report.report_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>

                    <button 
                      onClick={() => handleDelete(report.report_id)}
                      className="btn-icon"
                    >
                      <svg xmlns="http://www.w.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon">
                        <path d="M3 6h18" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4 a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{textAlign: 'center', padding: "15px"}}>
                  No vulnerability reports found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}