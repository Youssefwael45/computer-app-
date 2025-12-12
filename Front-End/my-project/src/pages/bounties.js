import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Bounties() {
  const [bounties, setBounties] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/bounty?id=%")
      .then(response => {
        setBounties(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the bounties!", error);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bounty?")) {
      return;
    }
    try {
      await axios.delete(`http://localhost:3000/api/bounty?id=${id}`);
      setBounties(bounties.filter(bounty => bounty.bounty_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the bounty.");
    }
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'paid': case 'approved': return 'badge badge-success';
      case 'pending': return 'badge badge-warning';
      case 'rejected': case 'cancelled': return 'badge badge-danger';
      default: return 'badge';
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Bounties</h1>
          <p>Manage all bounty payments and statuses</p>
        </div>
        <Link to="/bounties/create" className="btn btn-primary">
          Create Bounty
        </Link>
      </div>

      <div className="card" style={{padding: 0}}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{width: 50}}>ID</th>
              <th>Report ID</th>
              <th>Researcher ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Issued Date</th>
              <th style={{width: 100, textAlign: 'center'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bounties.map(bounty => (
              <tr key={bounty.bounty_id}>
                <td>{bounty.bounty_id}</td>
                <td>
                  <Link to={`/vulnerabilities/details/${bounty.report_id}`} style={{color: 'var(--color-primary)', textDecoration: 'none'}}>
                    #{bounty.report_id}
                  </Link>
                </td>
                <td>Researcher ID: {bounty.researcher_id}</td>
                <td>
                  <span className={getStatusClass(bounty.payment_status)}>
                    {bounty.currency} {bounty.bounty_amount}
                  </span>
                </td>
                <td>
                  <span className={getStatusClass(bounty.payment_status)}>
                    {bounty.payment_status}
                  </span>
                </td>
                <td>{new Date(bounty.issued_at).toISOString().split('T')[0]}</td>
                
                {/* --- ACTIONS CELL UPDATED WITH ICONS --- */}
                <td className="actions-cell">
                  <Link to={`/bounties/edit/${bounty.bounty_id}`} className="btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  </Link>
                  <button
                    onClick={() => handleDelete(bounty.bounty_id)}
                    className="btn-icon"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon">
                      <path d="M3 6h18" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4 a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Bounties;