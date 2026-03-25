import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiPackage, FiRefreshCw, FiArrowRight } from 'react-icons/fi';
import api from '../api/api';
import ProductCard from './ProductCard';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeatured();
  }, []);

  const fetchFeatured = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/products/featured');
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><FiAlertTriangle size={48} /></div>
        <h3 className="empty-state-title">Something went wrong</h3>
        <p className="empty-state-text">{error}</p>
        <button className="btn" onClick={fetchFeatured}>
          <FiRefreshCw size={14} />
          Try Again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><FiPackage size={48} /></div>
        <h3 className="empty-state-title">No featured projects yet</h3>
        <p className="empty-state-text">Check back soon for awesome hardware projects!</p>
      </div>
    );
  }

  return (
    <>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            style={{ animationDelay: `${index * 0.1}s` }}
          />
        ))}
      </div>

      <div className="explore-all-cta">
        <Link to="/projectkits" className="btn btn-primary">
          Explore All Project Kits <FiArrowRight size={16} />
        </Link>
      </div>
    </>
  );
}
