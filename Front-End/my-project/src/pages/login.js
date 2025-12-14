import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/login-style.css';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.get(`http://localhost:3000/api/login?email=${email}&password_hash=${password}`);

      console.log("Server Response:", response.data); // Debugging line

      // --- FIXED LOGIC HERE ---
      // Check if the Status is "OK" based on your Postman screenshot
      if (response.data.Status === "OK") {
        
        // Save a dummy user object since the backend didn't return user details
        localStorage.setItem('user', JSON.stringify({ email: email }));
        
        navigate('/dashboard'); 
      } else {
        setError('Invalid email or password');
      }

    } catch (err) {
      console.error("Login Error:", err);
      // If the backend returns a 404 or 401 when login fails, catch it here
      setError('Invalid email or password');
    }
  };

  return (
    <div>
      <div className="split-screen-container">
        <div className="branding-section">
          <div className="pattern-overlay" />
          <div className="branding-content">
            <div className="logo-container">
              <img src="/your-logo.png" alt="Cypher Logo" className="branding-logo" />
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
              {error && <div style={{color: 'red', marginBottom: '15px', textAlign: 'center'}}>{error}</div>}

              <div className="input-group">
                <i className="fas fa-user input-icon left-icon" />
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="input-group">
                <i className="fas fa-lock input-icon left-icon" />
                <input 
                  type="password" 
                  className="form-control" 
                  placeholder="Password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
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