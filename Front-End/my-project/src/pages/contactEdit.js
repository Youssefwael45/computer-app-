import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function ContactEdit() {
  const navigate = useNavigate();
  const { id } = useParams(); // Gets the ID from the URL (e.g., /contacts/edit/1)

  const [formData, setFormData] = useState({
    organization_id: '',
    contact_type: '',
    value: '',
    contact_person: '',
    contact_role: ''
  });

  // This runs once when the page loads to get the contact's current data
  useEffect(() => {
    axios.get(`http://localhost:3000/api/orgcontact?id=${id}`)
      .then(response => {
        // The backend returns an array, so we get the first [0] item
        if (response.data && response.data.length > 0) {
          setFormData(response.data[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch contact data:", err);
      });
  }, [id]); // The [id] means it will re-run if the ID in the URL changes

  // This updates the form data as you type
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // This runs when you click the "Update Contact" button
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/orgcontact?id=${id}`, formData);
      navigate('/contacts'); // Go back to the contacts list on success
    } catch (err) {
      console.error("Failed to update contact:", err);
      alert("Could not update the contact.");
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Edit Contact (ID: {id})</h1>
      </div>

      <div className="card">
        <h3 className="card-title">Contact Information</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Organization ID</label>
            <input
              type="number"
              name="organization_id"
              value={formData.organization_id}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Contact Type</label>
            <select
              name="contact_type"
              value={formData.contact_type}
              onChange={handleChange}
            >
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="security_email">Security Email</option>
              <option value="support_link">Support Link</option>
            </select>
          </div>

          <div className="form-group">
            <label>Value</label>
            <input
              type="text"
              name="value"
              value={formData.value}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Contact Person</label>
            <input
              type="text"
              name="contact_person"
              value={formData.contact_person}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Role</label>
            <input
              type="text"
              name="contact_role"
              value={formData.contact_role}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Update Contact
            </button>
            <Link to="/contacts" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactEdit;