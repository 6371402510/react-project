import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ setIsAuthenticated }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      // Get users from localStorage
      const usersData = localStorage.getItem('users');
      
      if (!usersData) {
        setError('No users found. Please sign up first.');
        setIsLoading(false);
        return;
      }

      let users = [];
      try {
        users = JSON.parse(usersData);
        
        // Ensure users is an array
        if (!Array.isArray(users)) {
          console.error('Users data is not an array:', users);
          localStorage.removeItem('users'); // Clear corrupted data
          setError('User data corrupted. Please sign up again.');
          setIsLoading(false);
          return;
        }
      } catch (parseError) {
        console.error('Error parsing users data:', parseError);
        localStorage.removeItem('users'); // Clear corrupted data
        setError('User data corrupted. Please sign up again.');
        setIsLoading(false);
        return;
      }

      // Find user by username (case-insensitive) and exact password match
      const user = users.find(u => 
        u.username.toLowerCase() === username.toLowerCase().trim() && 
        u.password === password
      );

      if (user) {
        // Store current user session
        const currentUserData = {
          username: user.username,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          id: user.id
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUserData));
        
        setIsAuthenticated(true);
        navigate('/');
      } else {
        // Check if username exists but password is wrong
        const usernameExists = users.some(u => 
          u.username.toLowerCase() === username.toLowerCase().trim()
        );
        
        if (usernameExists) {
          setError('Incorrect password. Please try again.');
        } else {
          setError('Username not found. Please sign up first.');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('An error occurred during login. Please try again.');
    }
    
    setIsLoading(false);
  };

  // Demo credentials auto-fill for testing
  const fillDemoCredentials = () => {
    setUsername('admin');
    setPassword('1234');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <svg viewBox="0 0 24 24" width="40" height="40">
              <defs>
                <linearGradient id="login-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b6b" />
                  <stop offset="50%" stopColor="#4ecdc4" />
                  <stop offset="100%" stopColor="#45b7d1" />
                </linearGradient>
              </defs>
              <path 
                fill="url(#login-gradient)" 
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              />
            </svg>
          </div>
          <h1>Welcome Back</h1>
          <p>Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {error && (
            <div className="error-message">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>
              </svg>
              {error}
            </div>
          )}

          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isLoading}
            />
            <svg className="input-icon" viewBox="0 0 16 16" width="18" height="18">
              <path fill="currentColor" d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
            </svg>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
            <svg className="input-icon" viewBox="0 0 16 16" width="18" height="18">
              <path fill="currentColor" d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
            </svg>
          </div>

          <div className="form-options">
            <label className="checkbox-container">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#forgot" className="forgot-link">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>

          <button 
            type="button" 
            className="demo-button"
            onClick={fillDemoCredentials}
            disabled={isLoading}
          >
            Fill Demo Credentials
          </button>
        </form>

        <div className="demo-credentials">
          <div className="demo-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
            </svg>
            Test Credentials
          </div>
          <p>Username: <strong>admin</strong></p>
          <p>Password: <strong>1234</strong></p>
        </div>

        <div className="signup-link">
          Don't have an account? <a href="/signup">Sign up</a>
        </div>
      </div>

      <div className="login-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  );
}

export default Login;