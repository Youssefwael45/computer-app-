import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Programs() {
  // --- CONNECTION PART 1: State ---
  const [programs, setPrograms] = useState([]);

  // --- CONNECTION PART 2: Getting the Data ---
  useEffect(() => {
    axios.get("http://localhost:3000/api/program?id=%")
      .then(response => {
        setPrograms(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the programs!", error);
      });
  }, []);

  // --- CONNECTION PART 3: Deleting Data ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this program?")) {
      return;
    }
    try {
      await axios.delete(`http://localhost:3000/api/program?id=${id}`);
      // Update the UI immediately
      setPrograms(programs.filter(p => p.program_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the program.");
    }
  };

  // Helper for status badge colors
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'badge badge-success';
      case 'draft': return 'badge badge-warning';
      case 'closed': case 'archived': return 'badge badge-danger';
      default: return 'badge';
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Programs</h1>
          <p>Manage all bug bounty programs</p>
        </div>

        <Link to="/programs/create" className="btn btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} style={{ marginRight: 5 }} fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M12 5v14M5 12h14" />
          </svg>
          Create Program
        </Link>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: 50 }}>ID</th>
              <th>Name</th>
              <th>Organization ID</th>
              <th>Status</th>
              <th>Min Reward</th>
              <th>Max Reward</th>
              <th>Created</th>
              <th style={{ width: 100, textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {programs.length > 0 ? (
              // --- CONNECTION PART 4: Displaying the Data ---
              programs.map(program => (
                <tr key={program.program_id}>
                  <td>{program.program_id}</td>
                  <td>{program.program_name}</td>
                  <td>{program.organization_id}</td>
                  <td><span className={getStatusClass(program.status)}>{program.status}</span></td>
                  <td>{program.currency} {program.min_reward}</td>
                  <td>{program.currency} {program.max_reward}</td>
                  <td>{new Date(program.created_at).toLocaleDateString()}</td>
                  
                  <td className="actions-cell">
                    <Link to={`/programs/edit/${program.program_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>

                    <button
                      className="btn-icon"
                      onClick={() => handleDelete(program.program_id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer' }}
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
                <td colSpan="8" style={{ textAlign: "center", padding: "15px" }}>
                  No programs found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Programs;