import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/login-style.css';

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/'); // redirect to dashboard
  };

  return (
    <div>
      <div className="split-screen-container">

        <div className="branding-section">
          <div className="pattern-overlay" />
          <div className="branding-content">
            <div className="logo-container">
              <img src="../assets/your-logo.png" alt="Cypher Logo" className="branding-logo" />
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="login-card">

            <div className="card-header">
              <h3>Welcome Back</h3>
              <p>Sign in to continue</p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="input-group">
                <i className="fas fa-user input-icon left-icon" />
                <input type="text" className="form-control" placeholder="Username" required />
              </div>

              <div className="input-group">
                <i className="fas fa-lock input-icon left-icon" />
                <input type="password" className="form-control" placeholder="Password" required />
              </div>

              <button type="submit" className="btn-login">Sign In</button>
            </form>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
