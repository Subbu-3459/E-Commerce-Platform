import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AuthCard() {
  const { login, signup, errorMsg, loading } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setSuccessMsg('');

    if (!username || !password) {
      setLocalError('Please fill out all required fields');
      return;
    }

    if (isLogin) {
      const ok = await login(username, password);
      if (ok) {
        setUsername('');
        setPassword('');
      }
    } else {
      if (!email) {
        setLocalError('Email is required for registration');
        return;
      }
      const ok = await signup(username, password, email);
      if (ok) {
        setSuccessMsg('Account created successfully! Please sign in.');
        setIsLogin(true);
        setPassword('');
        setEmail('');
      }
    }
  };

  const toggleTab = (loginTab) => {
    setIsLogin(loginTab);
    setLocalError('');
    setSuccessMsg('');
  };

  return (
    <div className="auth-card-container">
      <div className="auth-card glass-card animate-fade-in">
        <div className="auth-brand">
          <span className="auth-logo">🛒</span>
          <h2>NexShop</h2>
          <p className="auth-tagline">Step into the future of e-commerce</p>
        </div>

        <div className="auth-tabs">
          <button 
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => toggleTab(true)}
          >
            Sign In
          </button>
          <button 
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => toggleTab(false)}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {localError && <div className="auth-error-alert">{localError}</div>}
          {errorMsg && <div className="auth-error-alert">{errorMsg}</div>}
          {successMsg && <div className="auth-success-alert">{successMsg}</div>}

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              className="input-field" 
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              autoComplete="username"
            />
          </div>

          {!isLogin && (
            <div className="form-group animate-fade-in">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                className="input-field" 
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                autoComplete="email"
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              className="input-field" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              autoComplete="current-password"
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner"></span>
            ) : (
              isLogin ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span 
              className="auth-link" 
              onClick={() => toggleTab(!isLogin)}
            >
              {isLogin ? 'Register now' : 'Sign in here'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
