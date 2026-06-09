import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ecom_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All', 'Electronics', 'Clothing', 'Home & Kitchen', 'Books']);
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto-fetch cart and analytics when user logs in or switches tabs
  useEffect(() => {
    if (user) {
      fetchCart();
      if (user.role === 'ADMIN') {
        fetchAnalytics();
      }
    } else {
      setCart([]);
      setAnalytics(null);
    }
  }, [user]);

  // Fetch all products
  const fetchProducts = async (category = 'All') => {
    setLoading(true);
    try {
      let url = '/api/products';
      if (category && category !== 'All') {
        url += `?category=${encodeURIComponent(category)}`;
      }
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      } else {
        showError('Failed to fetch products');
      }
    } catch (err) {
      showError('Network error while fetching products');
    } finally {
      setLoading(false);
    }
  };

  // Fetch Cart Items
  const fetchCart = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/cart', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setCart(data);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  // Fetch Admin Analytics
  const fetchAnalytics = async () => {
    if (!user || user.role !== 'ADMIN') return;
    try {
      const res = await fetch('/api/admin/analytics', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (err) {
      console.error('Error fetching analytics:', err);
    }
  };

  // Handle User Login
  const login = async (username, password) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
        localStorage.setItem('ecom_user', JSON.stringify(data));
        setCurrentPage('home');
        return true;
      } else {
        setErrorMsg(data.message || 'Login failed');
        return false;
      }
    } catch (err) {
      setErrorMsg('Server connection failure');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Handle User Signup
  const signup = async (username, password, email) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, email })
      });
      const data = await res.json();
      if (res.ok) {
        return true;
      } else {
        setErrorMsg(data.message || 'Signup failed');
        return false;
      }
    } catch (err) {
      setErrorMsg('Server connection failure');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Handle Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecom_user');
    setCart([]);
    setAnalytics(null);
    setCurrentPage('home');
  };

  // Add Item to Cart
  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      setCurrentPage('auth');
      return;
    }
    try {
      const res = await fetch('/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ productId, quantity })
      });
      if (res.ok) {
        fetchCart();
      }
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  // Update Cart Item (Quantity and Select/Checkbox Status)
  const updateCartItem = async (productId, quantity, selected) => {
    if (!user) return;
    try {
      const res = await fetch('/api/cart/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ productId, quantity, selected })
      });
      if (res.ok) {
        fetchCart();
      }
    } catch (err) {
      console.error('Error updating cart:', err);
    }
  };

  // Remove Item from Cart
  const removeCartItem = async (productId) => {
    if (!user) return;
    try {
      const res = await fetch(`/api/cart/remove/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (res.ok) {
        fetchCart();
      }
    } catch (err) {
      console.error('Error removing cart item:', err);
    }
  };

  // Checkout and Process Mock Payment
  const processCheckout = async () => {
    if (!user) return { success: false, message: 'Please log in' };
    try {
      const res = await fetch('/api/payment/checkout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        fetchCart();
        return { success: true, message: data.message, orderId: data.orderId };
      } else {
        return { success: false, message: data.message || 'Payment failed' };
      }
    } catch (err) {
      return { success: false, message: 'Server connection failure' };
    }
  };

  // Admin: Create Product
  const createProduct = async (productDetails) => {
    if (!user || user.role !== 'ADMIN') return;
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(productDetails)
      });
      if (res.ok) {
        fetchProducts(activeCategory);
        fetchAnalytics();
        return true;
      }
    } catch (err) {
      console.error('Error creating product:', err);
    }
    return false;
  };

  // Admin: Update Product
  const updateProduct = async (productId, productDetails) => {
    if (!user || user.role !== 'ADMIN') return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(productDetails)
      });
      if (res.ok) {
        fetchProducts(activeCategory);
        fetchAnalytics();
        return true;
      }
    } catch (err) {
      console.error('Error updating product:', err);
    }
    return false;
  };

  // Admin: Delete Product
  const deleteProduct = async (productId) => {
    if (!user || user.role !== 'ADMIN') return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (res.ok) {
        fetchProducts(activeCategory);
        fetchAnalytics();
        return true;
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
    return false;
  };

  const showError = (msg) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(''), 5000);
  };

  const navigateToDetails = (productId) => {
    setSelectedProductId(productId);
    setCurrentPage('details');
  };

  return (
    <AppContext.Provider value={{
      user, cart, products, categories, activeCategory, currentPage, selectedProductId, analytics, errorMsg, loading,
      setActiveCategory, setCurrentPage, setSelectedProductId, login, signup, logout, fetchProducts,
      addToCart, updateCartItem, removeCartItem, processCheckout,
      createProduct, updateProduct, deleteProduct, navigateToDetails, fetchAnalytics
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
