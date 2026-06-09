import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export default function ProductDetailPage() {
  const { selectedProductId, addToCart, setCurrentPage, user } = useApp();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [successNotice, setSuccessNotice] = useState(false);

  useEffect(() => {
    if (selectedProductId) {
      fetchProduct();
    }
  }, [selectedProductId]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${selectedProductId}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      }
    } catch (err) {
      console.error('Error fetching product details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product.id, quantity);
    setSuccessNotice(true);
    setTimeout(() => setSuccessNotice(false), 3000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product.id, quantity);
    setCurrentPage('cart');
  };

  const changeQuantity = (val) => {
    if (!product) return;
    const newQty = quantity + val;
    if (newQty >= 1 && newQty <= product.stockQuantity) {
      setQuantity(newQty);
    }
  };

  if (loading) {
    return (
      <div className="product-detail-page animate-fade-in">
        <div className="detail-loading-skeleton glass-card pulse">
          <div className="skeleton-image-large"></div>
          <div className="skeleton-details">
            <div className="skeleton-text line-1"></div>
            <div className="skeleton-text line-2"></div>
            <div className="skeleton-text line-3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-page animate-fade-in">
        <div className="empty-state glass-card">
          <h3>Product not found</h3>
          <button className="btn-primary" onClick={() => setCurrentPage('home')}>
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page animate-fade-in">
      <button className="btn-back" onClick={() => setCurrentPage('home')}>
        ← Back to Products
      </button>

      <div className="detail-container glass-card">
        <div className="detail-image-section">
          <img src={product.imageUrl} alt={product.name} className="detail-image" />
          <span className="detail-category">{product.category}</span>
        </div>

        <div className="detail-info-section">
          <h1 className="detail-title">{product.name}</h1>
          
          <div className="detail-rating-row">
            <span className="stars-rating">{'★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span className="rating-value">{product.rating} / 5.0</span>
          </div>

          <div className="detail-price-box">
            <span className="detail-price">${product.price.toFixed(2)}</span>
            <span className="detail-stock">
              {product.stockQuantity > 0 ? (
                <span className="in-stock-badge">In Stock ({product.stockQuantity} available)</span>
              ) : (
                <span className="out-of-stock-badge">Out of Stock</span>
              )}
            </span>
          </div>

          <p className="detail-description">{product.description}</p>

          {product.stockQuantity > 0 && !(user && user.role === 'ADMIN') && (
            <div className="detail-purchase-controls">
              <div className="quantity-selector-wrapper">
                <span className="label">Quantity:</span>
                <div className="quantity-selector">
                  <button className="selector-btn" onClick={() => changeQuantity(-1)} disabled={quantity <= 1}>-</button>
                  <span className="selector-val">{quantity}</span>
                  <button className="selector-btn" onClick={() => changeQuantity(1)} disabled={quantity >= product.stockQuantity}>+</button>
                </div>
              </div>

              <div className="detail-actions">
                <button className="btn-add-cart" onClick={handleAddToCart}>
                  Add to Cart 🛒
                </button>
                <button className="btn-buy-now btn-primary" onClick={handleBuyNow}>
                  Buy Now ⚡
                </button>
              </div>

              {successNotice && (
                <div className="success-toast animate-fade-in">
                  ✨ Added {quantity} item(s) to your cart successfully!
                </div>
              )}
            </div>
          )}

          {user && user.role === 'ADMIN' && (
            <div className="admin-notice-box">
              <p>🛡️ You are logged in as an <strong>Administrator</strong>. Shopping controls are disabled for admin accounts. You can manage this product in the Admin Panel.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
