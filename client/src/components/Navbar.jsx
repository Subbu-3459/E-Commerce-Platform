import React from 'react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { user, cart, currentPage, setCurrentPage, logout } = useApp();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="main-header">
      <div className="header-container">
        <div className="brand" onClick={() => setCurrentPage('home')}>
          <span className="brand-logo">🛒</span>
          <span className="brand-name">NexShop</span>
        </div>

        <nav className="nav-links">
          <span 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentPage('home')}
          >
            Home
          </span>

          {user && (
            <span 
              className={`nav-link ${currentPage === 'cart' ? 'active' : ''}`}
              onClick={() => setCurrentPage('cart')}
            >
              Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </span>
          )}

          {user && user.role === 'ADMIN' && (
            <span 
              className={`nav-link ${currentPage === 'admin' ? 'active' : ''}`}
              onClick={() => setCurrentPage('admin')}
            >
              Admin Panel
            </span>
          )}
        </nav>

        <div className="user-section">
          {user ? (
            <div className="user-profile">
              <span className="welcome-text">
                Hi, <strong className={user.role === 'ADMIN' ? 'admin-text' : 'user-text'}>{user.username}</strong>
              </span>
              <button className="btn-logout" onClick={logout}>
                Sign Out
              </button>
            </div>
          ) : (
            <button className="btn-signin" onClick={() => setCurrentPage('auth')}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
