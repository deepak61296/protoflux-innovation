import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import { FiPlus, FiEdit2, FiTrash2, FiPackage, FiUpload, FiLogOut, FiHome, FiStar, FiPrinter } from 'react-icons/fi';
import { HiOutlineLightningBolt } from 'react-icons/hi';

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    original_price: '',
    discount_percent: '0',
    has_discount: false,
    is_limited_offer: false,
    is_featured: false,
    is_sale: false,
    stock_label: '',
    category: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [globalSettings, setGlobalSettings] = useState({ promo_banner_active: 'false', promo_banner_text: '' });

  useEffect(() => {
    fetchProducts();
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await api.get('/settings');
      setGlobalSettings({
        promo_banner_active: data.promo_banner_active || 'false',
        promo_banner_text: data.promo_banner_text || ''
      });
    } catch (err) {
      console.error('Failed to fetch settings', err);
    }
  };

  const handleSettingsSave = async () => {
    try {
      await api.put('/settings', globalSettings);
      alert('Settings saved!');
    } catch (err) {
      alert('Failed to save settings');
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/adminpannel');
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      original_price: '',
      discount_percent: '0',
      has_discount: false,
      is_limited_offer: false,
      is_featured: false,
      is_sale: false,
      stock_label: '',
      category: '',
    });
    setImageFile(null);
    setImagePreview(null);
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price,
      original_price: product.original_price || '',
      discount_percent: product.discount_percent || '0',
      has_discount: !!product.original_price || product.discount_percent > 0,
      is_limited_offer: product.is_limited_offer || false,
      is_featured: product.is_featured || false,
      is_sale: product.is_sale || false,
      stock_label: product.stock_label || '',
      category: product.category || '',
    });
    setImageFile(null);
    setImagePreview(product.image_url || null);
    setShowModal(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('price', formData.price);
      data.append('original_price', formData.has_discount ? formData.original_price : '');
      data.append('discount_percent', formData.has_discount ? formData.discount_percent : '0');
      data.append('is_limited_offer', formData.is_limited_offer);
      data.append('is_featured', formData.is_featured);
      data.append('is_sale', formData.is_sale);
      data.append('stock_label', formData.stock_label);
      data.append('category', formData.category);
      if (imageFile) {
        data.append('image', imageFile);
      }

      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/products', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      setShowModal(false);
      fetchProducts();
    } catch (err) {
      console.error('Failed to save product:', err);
      alert('Failed to save product. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error('Failed to delete product:', err);
      alert('Failed to delete product.');
    }
  };

  const handlePriceChange = (e) => {
    const val = e.target.value;
    const newFormData = { ...formData, price: val };
    
    if (formData.has_discount && formData.original_price && Number(formData.original_price) > 0) {
      const priceVal = Number(val);
      const original = Number(formData.original_price);
      if (original > priceVal) {
        newFormData.discount_percent = Math.round(((original - priceVal) / original) * 100).toString();
      } else {
        newFormData.discount_percent = '0';
      }
    }
    setFormData(newFormData);
  };

  const handleOriginalPriceChange = (e) => {
    const val = e.target.value;
    const newFormData = { ...formData, original_price: val };
    
    if (val && formData.discount_percent && Number(formData.discount_percent) > 0) {
      const discount = Number(formData.discount_percent);
      const original = Number(val);
      newFormData.price = Math.round(original - (original * discount / 100)).toString();
    } else if (val && formData.price && Number(formData.price) > 0) {
      const original = Number(val);
      const currentPrice = Number(formData.price);
      if (original > currentPrice) {
        newFormData.discount_percent = Math.round(((original - currentPrice) / original) * 100).toString();
      }
    }
    setFormData(newFormData);
  };

  const handleDiscountChange = (e) => {
    const val = e.target.value;
    const newFormData = { ...formData, discount_percent: val };
    
    if (val && formData.original_price && Number(formData.original_price) > 0) {
      const discount = Number(val);
      const original = Number(formData.original_price);
      newFormData.price = Math.round(original - (original * discount / 100)).toString();
    }
    setFormData(newFormData);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="navbar-logo">
            PROTO<span>ZOA</span>
          </Link>
          <div className="navbar-links">
            <Link to="/" className="navbar-link"><FiHome size={14} /> /Home</Link>
            <button
              className="btn btn-sm btn-danger"
              onClick={handleLogout}
            >
              <FiLogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="admin-dashboard container">
        <div style={{ background: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-lg)', marginBottom: '32px', border: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiPrinter /> Global Promotional Banner
          </h2>
          <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: '1fr 2fr auto', alignItems: 'end' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">PrintEase Banner Active</label>
              <select 
                className="form-input" 
                value={globalSettings.promo_banner_active || 'false'}
                onChange={e => setGlobalSettings({...globalSettings, promo_banner_active: e.target.value})}
              >
                <option value="true">Yes (Scrolling Banner On)</option>
                <option value="false">No (Hidden)</option>
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Banner Text</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Introducing PrintEase in CU!..."
                value={globalSettings.promo_banner_text || ''}
                onChange={e => setGlobalSettings({...globalSettings, promo_banner_text: e.target.value})}
              />
            </div>
            <button className="btn btn-primary" onClick={handleSettingsSave} style={{ height: '42px', padding: '0 24px' }}>
              Save Settings
            </button>
          </div>
        </div>

        <div className="admin-header">
          <h1 className="admin-title">
            Admin <span>Dashboard</span>
          </h1>
          <div className="admin-actions">
            <button className="btn btn-primary" onClick={openAddModal}>
              <FiPlus size={16} /> Add Product
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="loading-spinner" />
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><FiPackage size={48} /></div>
            <h3 className="empty-state-title">No products yet</h3>
            <p className="empty-state-text">Start by adding your first hardware project.</p>
            <button className="btn btn-primary" onClick={openAddModal}>
              <FiPlus size={14} /> Add First Product
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="product-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Featured</th>
                  <th>Limited</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="product-table-image"
                        />
                      ) : (
                        <div
                          className="product-table-image"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'var(--bg-secondary)',
                            fontSize: '1.5rem',
                          }}
                        >
                          <FiPackage size={24} />
                        </div>
                      )}
                    </td>
                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                    <td>
                      <span className="font-mono text-accent" style={{ fontSize: '0.8rem' }}>
                        {product.category || '—'}
                      </span>
                    </td>
                    <td className="font-mono">
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {product.original_price > 0 && (
                          <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                            ₹{Math.round(parseFloat(product.original_price))}
                          </span>
                        )}
                        <span style={{ fontWeight: 600 }}>₹{Math.round(parseFloat(product.price))}</span>
                        {product.discount_percent > 0 && (
                          <span style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>{product.discount_percent}% OFF</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {product.is_sale && <span className="table-badge table-badge-active" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>SALE</span>}
                        {product.is_featured && <span className="table-badge table-badge-active"><FiStar size={10} /> Featured</span>}
                        {product.is_limited_offer && <span className="table-badge"><HiOutlineLightningBolt size={10} /> Limited</span>}
                      </div>
                    </td>
                    <td>
                      <div className="product-table-actions">
                        <button
                          className="btn btn-sm"
                          onClick={() => openEditModal(product)}
                        >
                          <FiEdit2 size={14} /> Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(product.id)}
                        >
                          <FiTrash2 size={14} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Arduino Weather Station"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  placeholder="Describe your project..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.checked })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Arduino, ESP32, IoT"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>

              <div className="form-group">
                <div className="form-checkbox">
                  <input
                    type="checkbox"
                    id="has_discount"
                    checked={formData.has_discount}
                    onChange={(e) => setFormData({ ...formData, has_discount: e.target.checked })}
                  />
                  <label htmlFor="has_discount">Apply Discount (Show crossed out original price)</label>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: formData.has_discount ? '1fr 1fr 1fr' : '1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">{formData.has_discount ? 'Selling Price (₹) *' : 'Price (₹) *'}</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="999"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handlePriceChange}
                    required
                  />
                </div>

                {formData.has_discount && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Original Price (₹)</label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="1299"
                        min="0"
                        step="0.01"
                        value={formData.original_price}
                        onChange={handleOriginalPriceChange}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Discount Badge % (Optional)</label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="25"
                        min="0"
                        max="100"
                        value={formData.discount_percent}
                        onChange={handleDiscountChange}
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Custom Stock Badge Label (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Limited, Low in stock, or 2 in stock"
                  value={formData.stock_label}
                  onChange={(e) => setFormData({ ...formData, stock_label: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div className="form-checkbox">
                  <input
                    type="checkbox"
                    id="is_featured"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  />
                  <label htmlFor="is_featured"><FiStar size={14} style={{verticalAlign: 'middle', marginRight: 4}} /> Mark as Featured</label>
                </div>
                <div className="form-checkbox">
                  <input
                    type="checkbox"
                    id="is_limited_offer"
                    checked={formData.is_limited_offer}
                    onChange={(e) => setFormData({ ...formData, is_limited_offer: e.target.checked })}
                  />
                  <label htmlFor="is_limited_offer"><HiOutlineLightningBolt size={14} style={{verticalAlign: 'middle', marginRight: 4}} /> Mark as Limited</label>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Product Image</label>
                <div className="image-upload">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="image-upload-preview"
                    />
                  ) : (
                    <>
                      <div className="image-upload-icon"><FiUpload size={32} /></div>
                      <p className="image-upload-text">
                        Click or drag to upload image
                      </p>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Saving...'
                    : editingProduct
                    ? 'Update Product'
                    : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
