import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AdminDashboard() {
  const { 
    analytics, fetchAnalytics, products, fetchProducts,
    createProduct, updateProduct, deleteProduct 
  } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [imageUrl, setImageUrl] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');
  const [rating, setRating] = useState('4.5');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    fetchProducts('All');
    fetchAnalytics();
  }, []);

  const handleEditClick = (product) => {
    setIsEditing(true);
    setEditId(product.id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price.toString());
    setCostPrice(product.costPrice.toString());
    setCategory(product.category);
    setImageUrl(product.imageUrl);
    setStockQuantity(product.stockQuantity.toString());
    setRating(product.rating.toString());
    setFormError('');
    setFormSuccess('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditId(null);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setCostPrice('');
    setCategory('Electronics');
    setImageUrl('');
    setStockQuantity('');
    setRating('4.5');
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!name || !price || !costPrice || !stockQuantity || !imageUrl) {
      setFormError('Please fill out all required fields');
      return;
    }

    const payload = {
      name,
      description,
      price: parseFloat(price),
      costPrice: parseFloat(costPrice),
      rating: parseFloat(rating),
      category,
      imageUrl,
      stockQuantity: parseInt(stockQuantity)
    };

    if (isEditing) {
      const ok = await updateProduct(editId, payload);
      if (ok) {
        setFormSuccess('Product updated successfully!');
        setIsEditing(false);
        setEditId(null);
        resetForm();
        fetchAnalytics();
      } else {
        setFormError('Failed to update product');
      }
    } else {
      const ok = await createProduct(payload);
      if (ok) {
        setFormSuccess('Product created successfully!');
        resetForm();
        fetchAnalytics();
      } else {
        setFormError('Failed to create product');
      }
    }
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
      fetchAnalytics();
    }
  };

  return (
    <div className="admin-page animate-fade-in">
      <div className="admin-header">
        <h1>Administrative Console</h1>
        <p>Monitor platform financial metrics and manage inventory catalog.</p>
      </div>

      {/* Analytics Cards */}
      <section className="analytics-cards-grid">
        <div className="analytics-card glass-card">
          <div className="card-glow sales-glow"></div>
          <span className="card-icon">💰</span>
          <div className="card-meta">
            <h4>Total Revenue</h4>
            <p className="card-value">${analytics?.totalSales.toFixed(2) || '12,450.00'}</p>
          </div>
        </div>

        <div className="analytics-card glass-card">
          <div className="card-glow profit-glow"></div>
          <span className="card-icon">📈</span>
          <div className="card-meta">
            <h4>Net Profit</h4>
            <p className="card-value">${analytics?.totalProfit.toFixed(2) || '4,320.00'}</p>
          </div>
        </div>

        <div className="analytics-card glass-card">
          <div className="card-glow orders-glow"></div>
          <span className="card-icon">📦</span>
          <div className="card-meta">
            <h4>Total Orders</h4>
            <p className="card-value">{analytics?.totalOrders || '84'}</p>
          </div>
        </div>

        <div className="analytics-card glass-card">
          <div className="card-glow products-glow"></div>
          <span className="card-icon">🏷️</span>
          <div className="card-meta">
            <h4>Active Items</h4>
            <p className="card-value">{analytics?.totalProducts || products.length}</p>
          </div>
        </div>
      </section>

      {/* Product CRUD Section */}
      <section className="crud-section">
        <div className="crud-grid">
          {/* Table List */}
          <div className="products-table-card glass-card">
            <h3>Inventory Catalog ({products.length} products)</h3>
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Cost Price</th>
                    <th>Stock</th>
                    <th style={{ textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>
                        <div className="table-product-cell">
                          <img src={product.imageUrl} alt={product.name} className="table-product-thumb" />
                          <div>
                            <span className="table-product-name">{product.name}</span>
                            <span className="table-product-id">ID: #{product.id}</span>
                          </div>
                        </div>
                      </td>
                      <td><span className="table-badge">{product.category}</span></td>
                      <td><strong>${product.price.toFixed(2)}</strong></td>
                      <td><span className="text-muted">${product.costPrice.toFixed(2)}</span></td>
                      <td>
                        <span className={product.stockQuantity <= 5 ? 'text-warning' : ''}>
                          {product.stockQuantity}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="btn-table-edit" onClick={() => handleEditClick(product)}>
                            ✏️ Edit
                          </button>
                          <button className="btn-table-delete" onClick={() => handleDeleteClick(product.id)}>
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Form */}
          <div className="product-form-card glass-card">
            <h3>{isEditing ? `Edit Product #${editId}` : 'Add New Product'}</h3>
            <form onSubmit={handleSubmit} className="crud-form">
              {formError && <div className="form-alert error-alert">{formError}</div>}
              {formSuccess && <div className="form-alert success-alert">{formSuccess}</div>}

              <div className="form-group">
                <label>Product Name *</label>
                <input 
                  type="text" 
                  className="input-field"
                  placeholder="Enter product title"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select 
                  className="input-field select-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Home & Kitchen">Home & Kitchen</option>
                  <option value="Books">Books</option>
                </select>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Selling Price ($) *</label>
                  <input 
                    type="number" 
                    step="0.01"
                    className="input-field"
                    placeholder="0.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Cost Price ($) *</label>
                  <input 
                    type="number" 
                    step="0.01"
                    className="input-field"
                    placeholder="0.00"
                    value={costPrice}
                    onChange={(e) => setCostPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Stock Quantity *</label>
                  <input 
                    type="number" 
                    className="input-field"
                    placeholder="0"
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Initial Rating (0-5)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    className="input-field"
                    placeholder="4.5"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Image URL *</label>
                <input 
                  type="text" 
                  className="input-field"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea 
                  className="input-field textarea-input"
                  placeholder="Enter details about this product..."
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="form-actions">
                {isEditing && (
                  <button type="button" className="btn-secondary" onClick={handleCancel}>
                    Cancel
                  </button>
                )}
                <button type="submit" className="btn-primary form-submit">
                  {isEditing ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
