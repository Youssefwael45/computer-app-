import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Contacts() {
  // --- CONNECTION PART 1: State ---
  // This creates an empty box to hold the contacts we get from the backend.
  const [contacts, setContacts] = useState([]);

  // --- CONNECTION PART 2: Getting the Data ---
  // This `useEffect` runs once when the page loads.
  useEffect(() => {
    // It sends a GET request to your backend's URL.
    axios.get("http://localhost:3000/api/orgcontact?id=%")
      .then(response => {
        // When the data arrives, we save it into our 'contacts' box.
        setContacts(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the contacts!", error);
      });
  }, []);

  // --- CONNECTION PART 3: Deleting Data ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) {
      return;
    }
    try {
      // It sends a DELETE request to your backend with the contact's ID.
      await axios.delete(`http://localhost:3000/api/orgcontact?id=${id}`);
      // This updates the list on the screen immediately without reloading.
      setContacts(contacts.filter(contact => contact.contact_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the contact.");
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Organization Contacts</h1>
          <p>Manage organization contact information</p>
        </div>
        <Link to="/contacts/create" className="btn btn-primary">
          + Add Contact
        </Link>
      </div>

      <div className="card" style={{padding: 0}}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Organization ID</th>
              <th>Type</th>
              <th>Value</th>
              <th>Contact Person</th>
              <th>Role</th>
              <th style={{textAlign: 'center'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length > 0 ? (
              // --- CONNECTION PART 4: Displaying the Data ---
              // This loops over the 'contacts' box and creates a table row for each item.
              contacts.map(contact => (
                <tr key={contact.contact_id}>
                  <td>{contact.contact_id}</td>
                  <td>{contact.organization_id}</td>
                  <td>{contact.contact_type}</td>
                  <td>{contact.value}</td>
                  <td>{contact.contact_person}</td>
                  <td>{contact.contact_role}</td>
                  <td className="actions-cell">
                    <Link to={`/contacts/edit/${contact.contact_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>
                    <button
                      className="btn-icon"
                      onClick={() => handleDelete(contact.contact_id)}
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
                <td colSpan="7" style={{textAlign: 'center', padding: "15px"}}>
                  No contacts found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Contacts;