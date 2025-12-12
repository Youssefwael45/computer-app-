import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function PaymentsEdit() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get payment ID from URL

  // State matches 'payment_payout' table columns
  const [formData, setFormData] = useState({
    bounty_id: '',
    amount: '',
    currency: 'USD',
    method_id: '',
    account_details: '',
    transaction_reference: '',
    payment_status: '',
    notes: ''
  });

  // 1. Fetch existing payment data
  useEffect(() => {
    // Note: Matches the route defined in your backend
    axios.get(`http://localhost:3000/api/payment?id=${id}`)
      .then(response => {
        // Backend returns an array, take the first item
        if (response.data && response.data.length > 0) {
          setFormData(response.data[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch payment data:", err);
      });
  }, [id]);

  // 2. Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Submit Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/payment?id=${id}`, formData);
      navigate('/payments'); // Go back to list on success
    } catch (err) {
      console.error("Failed to update payment:", err);
      alert("Could not update the payment record.");
    }
  };

  return (
    // Uses Layout, so we only render the content
    <div className="content-wrapper">

      <div className="page-header">
        <div className="header-text">
          <h1>Edit Payment (ID: {id})</h1>
        </div>
      </div>

      <div className="form-container">
        <div className="form-card">

          <h3 className="form-section-title">Payment Information</h3>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label className="form-label">Bounty ID</label>
              <input 
                type="number" 
                name="bounty_id" 
                className="form-control" 
                value={formData.bounty_id} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Amount</label>
                <input 
                  type="number" 
                  step="0.01" 
                  name="amount" 
                  className="form-control" 
                  value={formData.amount} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="form-group half-width">
                <label className="form-label">Currency</label>
                <select 
                  name="currency" 
                  className="form-control form-select" 
                  value={formData.currency} 
                  onChange={handleChange}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="EGP">EGP</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Method ID</label>
              <input 
                type="number" 
                name="method_id" 
                className="form-control" 
                placeholder="e.g. 1 (PayPal), 2 (Bank)"
                value={formData.method_id} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Account Details</label>
              <textarea 
                name="account_details" 
                className="form-control" 
                rows={2} 
                value={formData.account_details} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Transaction Reference</label>
                <input 
                  type="text" 
                  name="transaction_reference" 
                  className="form-control" 
                  value={formData.transaction_reference} 
                  onChange={handleChange} 
                />
              </div>

              <div className="form-group half-width">
                <label className="form-label">Payment Status</label>
                <select 
                  name="payment_status" 
                  className="form-control form-select" 
                  value={formData.payment_status} 
                  onChange={handleChange}
                >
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
              <textarea 
                name="notes" 
                className="form-control" 
                rows={4} 
                value={formData.notes} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">
                Update Payment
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

export default PaymentsEdit;