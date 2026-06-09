import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import AuthCard from './components/AuthCard';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import AdminDashboard from './pages/AdminDashboard';
import MockPaymentPage from './pages/MockPaymentPage';
import './App.css';

function AppContent() {
  const { currentPage, errorMsg } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'details':
        return <ProductDetailPage />;
      case 'cart':
        return <CartPage />;
      case 'admin':
        return <AdminDashboard />;
      case 'auth':
        return <AuthCard />;
      case 'payment':
        return <MockPaymentPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app-layout">
      <Navbar />
      
      {errorMsg && (
        <div className="global-error-toast animate-fade-in">
          ⚠️ {errorMsg}
        </div>
      )}

      <main className="main-content">
        {renderPage()}
      </main>

      <footer className="main-footer">
        <div className="footer-container">
          <p>&copy; {new Date().getFullYear()} NexShop E-Commerce Platform. Designed for modern performance.</p>
          <div className="footer-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Support Helpdesk</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
