import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function BountiesEdit() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get the ID from the URL

  // State to hold all the form data
  const [formData, setFormData] = useState({
    report_id: '',
    researcher_id: '',
    program_id: '',
    organization_id: '',
    bounty_amount: '',
    bonus_amount: '',
    tax_deduction: '',
    currency: '',
    payment_status: '',
    notes: ''
  });

  // Fetch the existing bounty data when the page loads
  useEffect(() => {
    axios.get(`http://localhost:3000/api/bounty?id=${id}`)
      .then(response => {
        if (response.data && response.data.length > 0) {
          setFormData(response.data[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch bounty data:", err);
      });
  }, [id]);

  // Updates the state as the user types
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submits the updated data to the backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/bounty?id=${id}`, formData);
      navigate('/bounties'); // Go back to the list on success
    } catch (err) {
      console.error("Failed to update bounty:", err);
      alert("Could not update the bounty.");
    }
  };

  return (
    // Uses the Layout, so only the page-content is needed
    <div className="page-content">
      <div className="page-header">
        <h1>Edit Bounty (ID: {id})</h1>
      </div>

      <div className="card" style={{maxWidth: 800}}>
        <h3 className="card-header">Bounty Information</h3>

        <form onSubmit={handleSubmit}>

          {/* These fields are usually not editable, but we show them for context */}
          <div className="form-group">
            <label>Report ID</label>
            <input type="number" name="report_id" value={formData.report_id} onChange={handleChange} disabled />
          </div>
          
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Bounty Amount</label>
              <input type="number" step="0.01" name="bounty_amount" value={formData.bounty_amount} onChange={handleChange} required />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Bonus Amount</label>
              <input type="number" step="0.01" name="bonus_amount" value={formData.bonus_amount} onChange={handleChange} />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Tax Deduction</label>
              <input type="number" step="0.01" name="tax_deduction" value={formData.tax_deduction} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Currency</label>
              <select name="currency" value={formData.currency} onChange={handleChange}>
                <option>USD</option>
                <option>EUR</option>
                <option>EGP</option>
                <option>GBP</option>
              </select>
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Payment Status</label>
              <select name="payment_status" value={formData.payment_status} onChange={handleChange}>
                <option>pending</option>
                <option>approved</option>
                <option>paid</option>
                <option>rejected</option>
                <option>cancelled</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea name="notes" rows={4} value={formData.notes} onChange={handleChange}></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Update Bounty</button>
            <Link to="/bounties" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BountiesEdit;