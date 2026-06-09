import React from 'react';
import { useApp } from '../context/AppContext';

export default function CartItemRow({ item }) {
  const { updateCartItem, removeCartItem } = useApp();
  const product = item.product;

  const handleSelectToggle = (e) => {
    updateCartItem(product.id, item.quantity, e.target.checked);
  };

  const handleQuantityChange = (newQty) => {
    if (newQty <= 0) {
      removeCartItem(product.id);
    } else if (newQty <= product.stockQuantity) {
      updateCartItem(product.id, newQty, item.selected);
    }
  };

  return (
    <div className="cart-item-row glass-card animate-fade-in">
      <div className="cart-checkbox-col">
        <label className="checkbox-container">
          <input 
            type="checkbox" 
            checked={item.selected} 
            onChange={handleSelectToggle}
          />
          <span className="checkmark"></span>
        </label>
      </div>

      <div className="cart-image-col">
        <img src={product.imageUrl} alt={product.name} className="cart-item-image" />
      </div>

      <div className="cart-details-col">
        <h4 className="cart-item-title">{product.name}</h4>
        <span className="cart-item-category">{product.category}</span>
        <span className="cart-item-price-unit">${product.price.toFixed(2)} each</span>
      </div>

      <div className="cart-quantity-col">
        <div className="quantity-controls">
          <button 
            className="qty-btn"
            onClick={() => handleQuantityChange(item.quantity - 1)}
          >
            -
          </button>
          <span className="qty-val">{item.quantity}</span>
          <button 
            className="qty-btn"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={item.quantity >= product.stockQuantity}
            title={item.quantity >= product.stockQuantity ? 'Maximum stock reached' : ''}
          >
            +
          </button>
        </div>
        <span className="cart-stock-notice">
          {product.stockQuantity < 5 && `Only ${product.stockQuantity} left`}
        </span>
      </div>

      <div className="cart-total-col">
        <span className="cart-item-subtotal">${(product.price * item.quantity).toFixed(2)}</span>
      </div>

      <div className="cart-remove-col">
        <button 
          className="btn-remove-item"
          onClick={() => removeCartItem(product.id)}
          title="Remove item"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
