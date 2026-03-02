import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('https://kodflix-reglogin-backend.vercel.app/auth/login', {
        username,
        password
      }, {
        withCredentials: true
      });
      if (response.status === 200) {
        // Redirect to external KodFlix Landing Page
        // Assuming user will set the specific domain, we'll keep a placeholder
        // or let the user know they can update this.
        window.location.href = 'https://kod-flix-landing-page-eight.vercel.app/'; // IMPORTANT: Replace this with your actual hosted KodFlix LandingPage URL
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="auth-wrapper fade-in">
      <div className="auth-header">
        <h1 className="netflix-logo">KODFLIX</h1>
      </div>
      <div className="auth-card">
        <h2>Sign In</h2>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleLogin} className="auth-form">
          <div className="auth-input-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="auth-input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="auth-btn">Sign In</button>
        </form>
        <div className="auth-footer">
          <p>
            New to Kodflix? <Link to="/signup">Sign up now.</Link>
          </p>
          <small>
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
          </small>
        </div>
      </div>
    </div>
  );
};

export default Login;
