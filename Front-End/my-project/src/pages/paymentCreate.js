import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function PaymentCreate() {
  const navigate = useNavigate();

  // State matches the 'payment_payout' table columns
  const [formData, setFormData] = useState({
    bounty_id: '',
    researcher_id: '', // Required by DB
    organization_id: '',
    amount: '',
    currency: 'USD',
    method_id: '', // Required by DB (e.g., 1 for PayPal, 2 for Bank)
    account_details: '',
    transaction_reference: '',
    payment_status: 'initiated',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/payment', formData);
      navigate('/payments'); // Go back to list on success
    } catch (err) {
      console.error("Failed to create payment:", err);
      alert("Could not create payment. Check that Bounty ID and Researcher ID exist.");
    }
  };

  return (
    // Uses Layout, so we only render the page content
    <div className="content-wrapper">
      <div className="page-header">
        <div className="header-text">
          <h1>Create Payment</h1>
        </div>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h3 className="form-section-title">Payment Information</h3>

          <form onSubmit={handleSubmit}>

            {/* --- IDs Section --- */}
            <div className="form-row">
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Bounty ID</label>
                <input 
                  type="number" name="bounty_id" className="form-control" 
                  value={formData.bounty_id} onChange={handleChange} required 
                />
              </div>
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Researcher ID</label>
                <input 
                  type="number" name="researcher_id" className="form-control" 
                  value={formData.researcher_id} onChange={handleChange} required 
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Organization ID (Optional)</label>
                <input 
                  type="number" name="organization_id" className="form-control" 
                  value={formData.organization_id} onChange={handleChange} 
                />
              </div>
              <div className="form-group" style={{flex: 1}}>
                <label className="form-label">Method ID</label>
                <input 
                  type="number" name="method_id" className="form-control" 
                  placeholder="e.g. 1 (PayPal)"
                  value={formData.method_id} onChange={handleChange} required 
                />
              </div>
            </div>

            {/* --- Financials Section --- */}
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Amount</label>
                <input 
                  type="number" step="0.01" name="amount" className="form-control" 
                  value={formData.amount} onChange={handleChange} required 
                />
              </div>

              <div className="form-group half-width">
                <label className="form-label">Currency</label>
                <select name="currency" className="form-control form-select" value={formData.currency} onChange={handleChange}>
                  <option>USD</option>
                  <option>EUR</option>
                  <option>EGP</option>
                  <option>GBP</option>
                </select>
              </div>
            </div>

            {/* --- Details Section --- */}
            <div className="form-group">
              <label className="form-label">Account Details</label>
              <textarea 
                name="account_details" className="form-control" rows={2} 
                placeholder="IBAN, Wallet Address, or Email"
                value={formData.account_details} onChange={handleChange}
              ></textarea>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Transaction Reference</label>
                <input 
                  type="text" name="transaction_reference" className="form-control" 
                  value={formData.transaction_reference} onChange={handleChange} 
                />
              </div>

              <div className="form-group half-width">
                <label className="form-label">Payment Status</label>
                <select name="payment_status" className="form-control form-select" value={formData.payment_status} onChange={handleChange}>
                  <option value="initiated">Initiated</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea name="notes" className="form-control" rows={4} value={formData.notes} onChange={handleChange}></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">
                Create Payment
              </button>

              <Link to="/payments" className="btn-secondary-form">
                Cancel
              </Link>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}

export default PaymentCreate;