import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Users() {
  const [users, setUsers] = useState([]);

  // Fetch users from backend
  useEffect(() => {
    axios.get("http://localhost:3000/api/user?id=%")
      .then(response => {
        setUsers(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the users!", error);
      });
  }, []);

  // Delete user logic
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }
    try {
      await axios.delete(`http://localhost:3000/api/user?id=${id}`);
      setUsers(users.filter(user => user.user_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the user.");
    }
  };

  // Helper for status colors
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'badge badge-success';
      case 'suspended': return 'badge badge-warning';
      case 'banned': return 'badge badge-danger';
      default: return 'badge';
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Manage system users and researchers</p>
        </div>
        <Link to="/users/create" className="btn btn-primary">
          + Add User
        </Link>
      </div>

      <div className="card" style={{padding: 0}}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{width: 50}}>ID</th>
              <th>Email</th>
              <th>Type</th>
              <th>Status</th>
              <th>Verified</th>
              <th>2FA</th>
              <th>Created</th>
              <th style={{width: 100, textAlign: 'center'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map(user => (
                <tr key={user.user_id}>
                  <td>{user.user_id}</td>
                  <td>{user.email}</td>
                  <td>{user.user_type}</td>
                  <td><span className={getStatusClass(user.account_status)}>{user.account_status}</span></td>
                  {/* Display checks or X based on boolean values */}
                  <td>{user.email_verified ? '✓' : 'X'}</td>
                  <td>{user.two_factor_enabled ? '✓' : 'X'}</td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                  
                  {/* --- ACTIONS CELL MATCHING CONTACTS STYLE --- */}
                  <td className="actions-cell">
                    <Link to={`/users/edit/${user.user_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>

                    <button
                      className="btn-icon"
                      onClick={() => handleDelete(user.user_id)}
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
                <td colSpan="8" style={{textAlign: 'center', padding: "15px"}}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;