import React from 'react';
import { useApp } from '../context/AppContext';
import CartItemRow from '../components/CartItemRow';

export default function CartPage() {
  const { cart, updateCartItem, setCurrentPage } = useApp();

  const selectedItems = cart.filter(item => item.selected);
  const totalAmount = selectedItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleSelectAll = (e) => {
    const isChecked = e.target.checked;
    cart.forEach(item => {
      if (item.selected !== isChecked) {
        updateCartItem(item.product.id, item.quantity, isChecked);
      }
    });
  };

  const isAllSelected = cart.length > 0 && cart.every(item => item.selected);
  const isSomeSelected = cart.length > 0 && cart.some(item => item.selected);

  const handleCheckoutClick = () => {
    if (selectedItems.length > 0) {
      setCurrentPage('payment');
    }
  };

  return (
    <div className="cart-page animate-fade-in">
      <div className="cart-header">
        <h1>Your Shopping Cart</h1>
        <p>Manage your selections and proceed to secure checkout.</p>
      </div>

      {cart.length > 0 ? (
        <div className="cart-layout">
          <div className="cart-items-section">
            <div className="cart-select-all-bar glass-card">
              <label className="checkbox-container">
                <input 
                  type="checkbox" 
                  checked={isAllSelected} 
                  onChange={handleSelectAll}
                />
                <span className="checkmark"></span>
                <span className="select-all-label">
                  Select All Items ({cart.length})
                </span>
              </label>
            </div>

            <div className="cart-items-list">
              {cart.map(item => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="cart-summary-section">
            <div className="cart-summary-card glass-card">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span>Total Items:</span>
                <span>{cart.reduce((acc, item) => acc + item.quantity, 0)}</span>
              </div>
              <div className="summary-row">
                <span>Selected Items:</span>
                <span>{selectedItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping:</span>
                <span className="free-shipping">FREE</span>
              </div>
              
              <hr className="divider" />
              
              <div className="summary-total-row">
                <span>Subtotal:</span>
                <span className="subtotal-val">${totalAmount.toFixed(2)}</span>
              </div>

              <button 
                className="btn-primary checkout-btn"
                disabled={selectedItems.length === 0}
                onClick={handleCheckoutClick}
              >
                Checkout Selected (${totalAmount.toFixed(2)})
              </button>
              
              {selectedItems.length === 0 && (
                <p className="checkout-warning">
                  * Select at least one item from the list to checkout
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="empty-cart-state glass-card">
          <span className="cart-empty-icon">🛒</span>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything to your cart yet. Check out our awesome catalog!</p>
          <button className="btn-primary" onClick={() => setCurrentPage('home')}>
            Explore Products
          </button>
        </div>
      )}
    </div>
  );
}
