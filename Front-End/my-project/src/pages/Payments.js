import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Payments() {
  // --- CONNECTION PART 1: State ---
  const [payments, setPayments] = useState([]);

  // --- CONNECTION PART 2: Getting the Data ---
  useEffect(() => {
    // Note: Assuming your backend endpoint for payments is /api/payment
    axios.get("http://localhost:3000/api/payment?id=%")
      .then(response => {
        setPayments(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the payments!", error);
      });
  }, []);

  // --- CONNECTION PART 3: Deleting Data ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this payment record?")) {
      return;
    }
    try {
      await axios.delete(`http://localhost:3000/api/payment?id=${id}`);
      setPayments(payments.filter(payment => payment.payout_id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the payment record.");
    }
  };

  // Helper for status badge colors
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return 'badge badge-green'; // Or badge-success
      case 'processing': return 'badge badge-yellow'; // Or badge-warning
      case 'initiated': return 'badge badge-yellow';
      case 'failed': case 'refunded': return 'badge badge-red'; // Or badge-danger
      default: return 'badge';
    }
  };

  return (
    // Uses the Layout component, so we remove the Sidebar and Top Bar
    <div className="content-wrapper">

      <div className="page-header">
        <div className="header-text">
          <h1>Payments</h1>
          <p>Track payment transactions</p>
        </div>

        {/* Create Payment */}
        <Link to="/payments/create" className="btn-create">
          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} style={{marginRight:5}}>
             <path d="M12 5v14" />
             <path d="M5 12h14" />
          </svg>
          Create Payment
        </Link>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Bounty ID</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Reference</th>
              <th>Status</th>
              <th>Processed Date</th>
              <th style={{ width: 100, textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {payments.length > 0 ? (
              // --- CONNECTION PART 4: Displaying the Data ---
              payments.map(payment => (
                <tr key={payment.payout_id}>
                  <td className="text-muted">{payment.payout_id}</td>
                  <td className="font-bold">{payment.bounty_id}</td>
                  <td className="text-muted">{payment.currency} {payment.amount}</td>
                  <td className="text-muted">{payment.method_id}</td> {/* Backend sends ID. Name needs JOIN */}
                  <td className="text-muted">{payment.transaction_reference || 'N/A'}</td>
                  
                  <td>
                    <span className={getStatusClass(payment.payment_status)}>
                      {payment.payment_status}
                    </span>
                  </td>
                  
                  <td className="text-muted">{new Date(payment.created_at).toLocaleDateString()}</td>
                  
                  <td className="actions-cell">
                    {/* Edit Button */}
                    <Link to={`/payments/edit/${payment.payout_id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="table-action-icon edit">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>

                    {/* Delete Button */}
                    <button 
                      onClick={() => handleDelete(payment.payout_id)}
                      className="btn-icon"
                      style={{background: 'none', border: 'none', cursor: 'pointer', color: '#dc3545'}}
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
                  No payment records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Payments;