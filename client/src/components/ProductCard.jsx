import React from 'react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { addToCart, navigateToDetails, user } = useApp();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product.id, 1);
  };

  const handleCardClick = () => {
    navigateToDetails(product.id);
  };

  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<span key={i} className="star-filled">★</span>);
      } else if (i - 0.5 <= rating) {
        stars.push(<span key={i} className="star-half">★</span>);
      } else {
        stars.push(<span key={i} className="star-empty">☆</span>);
      }
    }
    return stars;
  };

  return (
    <div className="product-card glass-card animate-fade-in" onClick={handleCardClick}>
      <div className="card-image-wrapper">
        <img src={product.imageUrl} alt={product.name} className="card-image" loading="lazy" />
        <span className="category-tag">{product.category}</span>
      </div>

      <div className="card-info">
        <h3 className="product-title">{product.name}</h3>
        
        <div className="rating-row">
          <div className="stars">{renderStars(product.rating)}</div>
          <span className="rating-text">({product.rating})</span>
        </div>

        <div className="price-row">
          <span className="price">${product.price.toFixed(2)}</span>
          <span className="stock-info">
            {product.stockQuantity > 0 ? (
              <span className="in-stock">{product.stockQuantity} left</span>
            ) : (
              <span className="out-of-stock">Out of stock</span>
            )}
          </span>
        </div>
      </div>

      <div className="card-actions" onClick={(e) => e.stopPropagation()}>
        <button 
          className="btn-card-secondary"
          onClick={handleCardClick}
        >
          Details
        </button>
        <button 
          className="btn-card-primary"
          onClick={handleAddToCart}
          disabled={product.stockQuantity <= 0 || (user && user.role === 'ADMIN')}
          title={user && user.role === 'ADMIN' ? 'Admins cannot shop' : 'Add to Cart'}
        >
          Add 🛒
        </button>
      </div>
    </div>
  );
}
