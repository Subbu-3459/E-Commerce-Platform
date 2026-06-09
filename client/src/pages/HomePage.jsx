import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { products, categories, activeCategory, setActiveCategory, fetchProducts, loading } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts(activeCategory);
  }, [activeCategory]);

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page animate-fade-in">
      <section className="hero-section glass-card">
        <div className="hero-content">
          <h1>Discover the Next Generation of Shopping</h1>
          <p>Explore curated premium collections with blazing fast checkouts and elegant designs.</p>
          
          <div className="search-bar-wrapper">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search products, brands, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      <nav className="category-navbar glass-card">
        <div className="category-container">
          {categories.map((category) => (
            <button 
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      <section className="products-section">
        <h2 className="section-title">
          {activeCategory === 'All' ? 'All Products' : `${activeCategory} Collection`}
          {searchTerm && <span className="search-result-count"> - Results for "{searchTerm}" ({filteredProducts.length})</span>}
        </h2>

        {loading ? (
          <div className="products-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton-card glass-card pulse">
                <div className="skeleton-image"></div>
                <div className="skeleton-text line-1"></div>
                <div className="skeleton-text line-2"></div>
                <div className="skeleton-text line-3"></div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state glass-card">
            <span className="empty-icon">🏜️</span>
            <h3>No products found</h3>
            <p>We couldn't find any items matching your criteria. Try adjusting your filters or search terms.</p>
            <button className="btn-primary" onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}>
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
