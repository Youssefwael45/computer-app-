import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function ContactCreate() {
  const navigate = useNavigate();

  // --- CONNECTION PART 1: State ---
  // This creates an object to hold the information the user types into the form.
  const [formData, setFormData] = useState({
    organization_id: '',
    contact_type: 'email',
    value: '',
    contact_person: '',
    contact_role: ''
  });

  // --- CONNECTION PART 2: Handling User Input ---
  // Every time the user types, this function updates the formData object.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- CONNECTION PART 3: Submitting the Data ---
  // This function runs when the "Add Contact" button is clicked.
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents the page from reloading
    try {
      // It sends a POST request to the backend with the formData.
      await axios.post('http://localhost:3000/api/orgcontact', formData);
      
      // If successful, it sends the user back to the main contacts list.
      navigate('/contacts');
    } catch (err) {
      console.error("Failed to create contact:", err);
      alert("Could not create the contact.");
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Add New Organization Contact</h1>
      </div>

      <div className="card" style={{maxWidth: 800}}>
        <h2 className="card-header">Contact Information</h2>

        {/* --- CONNECTION PART 4: Connecting the Form --- */}
        {/* The form is now connected to our handleSubmit logic. */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Organization ID</label>
            {/* The input's value and changes are now controlled by our state. */}
            <input
              type="number" name="organization_id" placeholder="Enter organization ID"
              value={formData.organization_id} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label>Contact Type</label>
            <select name="contact_type" value={formData.contact_type} onChange={handleChange}>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="security_email">Security Email</option>
              <option value="support_link">Support Link</option>
            </select>
          </div>

          <div className="form-group">
            <label>Value</label>
            <input
              type="text" name="value" placeholder="Enter the contact value"
              value={formData.value} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label>Contact Person</label>
            <input
              type="text" name="contact_person" placeholder="Enter the contact person name"
              value={formData.contact_person} onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Role</label>
            <input
              type="text" name="contact_role" placeholder="Enter the role"
              value={formData.contact_role} onChange={handleChange}
            />
          </div>

          <div className="form-actions" style={{marginTop: 30}}>
            <button type="submit" className="btn btn-primary" style={{width: 250}}>
              Add Contact
            </button>
            <Link to="/contacts" className="btn btn-secondary" style={{marginLeft: 15}}>
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactCreate;