import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function BountiesCreate() {
  const navigate = useNavigate();

  // State to hold all the form data
  const [formData, setFormData] = useState({
    report_id: '',
    researcher_id: '',
    program_id: '',
    organization_id: '',
    bounty_amount: '',
    bonus_amount: '0',
    tax_deduction: '0',
    currency: 'USD',
    payment_status: 'pending',
    notes: ''
  });

  // Updates the state as the user types
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submits the data to the backend when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/bounty', formData);
      navigate('/bounties'); // Go back to the list on success
    } catch (err) {
      console.error("Failed to create bounty:", err);
      alert("Could not create the bounty. Check console for details.");
    }
  };

  return (
    // Uses the Layout, so we only need the page-content part
    <div className="page-content">
      <div className="page-header">
        <h1>Create Bounty</h1>
      </div>

      <div className="card" style={{maxWidth: 800}}>
        <h3 className="card-header">Bounty Information</h3>

        <form onSubmit={handleSubmit}>
          
          {/* --- REQUIRED ID FIELDS ADDED --- */}
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Report ID</label>
              <input type="number" name="report_id" value={formData.report_id} onChange={handleChange} required />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Researcher ID</label>
              <input type="number" name="researcher_id" value={formData.researcher_id} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group" style={{flex: 1}}>
              <label>Program ID</label>
              <input type="number" name="program_id" value={formData.program_id} onChange={handleChange} required />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Organization ID</label>
              <input type="number" name="organization_id" value={formData.organization_id} onChange={handleChange} required />
            </div>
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
            <button type="submit" className="btn btn-primary">Create Bounty</button>
            <Link to="/bounties" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BountiesCreate;