import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function MockPaymentPage() {
  const { cart, processCheckout, setCurrentPage } = useApp();

  const selectedItems = cart.filter(item => item.selected);
  const totalAmount = selectedItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Form states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  
  // Payment states
  const [status, setStatus] = useState('idle'); // idle, processing, success, error
  const [loadingMsg, setLoadingMsg] = useState('');
  const [orderId, setOrderId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvv || !name) {
      setErrorMsg('Please complete all fields');
      return;
    }

    setErrorMsg('');
    setStatus('processing');
    
    // Simulate multi-step bank gateway transaction delay
    setLoadingMsg('Connecting to secure payment gateway...');
    setTimeout(() => {
      setLoadingMsg('Authenticating card details...');
      setTimeout(() => {
        setLoadingMsg('Verifying funds & processing transaction...');
        setTimeout(async () => {
          const result = await processCheckout();
          if (result.success) {
            setStatus('success');
            setOrderId(result.orderId);
          } else {
            setStatus('error');
            setErrorMsg(result.message || 'Payment processing failed');
          }
        }, 1000);
      }, 1000);
    }, 1000);
  };

  if (status === 'success') {
    return (
      <div className="payment-page animate-fade-in">
        <div className="payment-result-card glass-card success">
          <div className="success-icon-wrapper">
            <span className="success-icon">✔️</span>
          </div>
          <h1>Payment Successful!</h1>
          <p className="order-confirm-text">Your transaction has been approved and your order is on the way.</p>
          
          <div className="order-details-box">
            <div className="detail-row">
              <span>Order Number:</span>
              <strong>{orderId}</strong>
            </div>
            <div className="detail-row">
              <span>Amount Paid:</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </div>
            <div className="detail-row">
              <span>Delivery Status:</span>
              <span className="shipping-badge">Processing</span>
            </div>
          </div>

          <p className="sandbox-notice">Note: This is a secure mock sandbox transaction. No real funds were processed.</p>

          <button className="btn-primary" onClick={() => setCurrentPage('home')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page animate-fade-in">
      <div className="payment-header">
        <button className="btn-back-link" onClick={() => setCurrentPage('cart')} disabled={status === 'processing'}>
          ← Return to Cart
        </button>
        <h1>Secure Checkout Sandbox</h1>
        <p>You are in standard demo sandbox mode. Enter dummy card details to complete your order.</p>
      </div>

      <div className="payment-layout">
        {/* Left Column: Form */}
        <div className="payment-form-card glass-card">
          <h3>Card Payment details</h3>
          
          {errorMsg && <div className="payment-alert error">{errorMsg}</div>}

          {status === 'processing' ? (
            <div className="payment-processing-state">
              <div className="payment-spinner"></div>
              <h4>Processing Your Payment</h4>
              <p className="loading-message-text">{loadingMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="payment-form">
              <div className="form-group">
                <label>Cardholder Name</label>
                <input 
                  type="text" 
                  className="input-field"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength="40"
                  required
                />
              </div>

              <div className="form-group">
                <label>Card Number</label>
                <div className="input-with-icon">
                  <span className="input-icon">💳</span>
                  <input 
                    type="text" 
                    className="input-field"
                    placeholder="4111 2222 3333 4444"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    maxLength="19"
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input 
                    type="text" 
                    className="input-field"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV / CVC</label>
                  <input 
                    type="password" 
                    className="input-field"
                    placeholder="***"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                    maxLength="3"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary pay-now-btn">
                Authorize Payment of ${totalAmount.toFixed(2)}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Cart Item Summary List */}
        <div className="payment-summary-card glass-card">
          <h3>Order Items ({selectedItems.length})</h3>
          
          <div className="checkout-items-list">
            {selectedItems.map(item => (
              <div key={item.id} className="checkout-item-small">
                <img src={item.product.imageUrl} alt={item.product.name} className="item-thumb" />
                <div className="item-meta">
                  <span className="item-name">{item.product.name}</span>
                  <span className="item-qty">Qty: {item.quantity}</span>
                </div>
                <span className="item-total">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <hr className="divider" />
          
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping & Handling:</span>
            <span className="free-shipping">FREE</span>
          </div>
          <hr className="divider" />
          <div className="summary-total-row">
            <span>Grand Total:</span>
            <span className="subtotal-val">${totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
