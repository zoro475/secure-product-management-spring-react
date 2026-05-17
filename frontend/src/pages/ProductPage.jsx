import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pagination, setPagination] = useState({
    page: 0,
    totalPages: 0,
    totalElements: 0,
  });

  const fetchProducts = useCallback(async (page = 0) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/products', {
        params: { page, size: 10 },
      });
      setProducts(response.data.content || []);
      setPagination({
        page: response.data.number || 0,
        totalPages: response.data.totalPages || 0,
        totalElements: response.data.totalElements || 0,
      });
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const showMessage = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleCreate = async (productData) => {
    await api.post('/products', productData);
    setShowForm(false);
    showMessage('Product created successfully! 🎉');
    fetchProducts(pagination.page);
  };

  const handleUpdate = async (productData) => {
    await api.put(`/products/${editingProduct.id}`, productData);
    setShowForm(false);
    setEditingProduct(null);
    showMessage('Product updated successfully! ✅');
    fetchProducts(pagination.page);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      setShowDeleteConfirm(null);
      showMessage('Product deleted successfully! 🗑️');
      fetchProducts(pagination.page);
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const openCreate = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>📦 Products</h1>
          <p className="subtitle">
            {pagination.totalElements} product{pagination.totalElements !== 1 ? 's' : ''} total
          </p>
        </div>
        <button className="btn btn-primary" onClick={openCreate} id="add-product-btn">
          ➕ Add Product
        </button>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: 'var(--space-4)' }}>⚠️ {error}</div>}
      {success && <div className="alert alert-success" style={{ marginBottom: 'var(--space-4)' }}>✅ {success}</div>}

      <ProductList
        products={products}
        loading={loading}
        onEdit={openEdit}
        onDelete={(id) => setShowDeleteConfirm(id)}
      />

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => fetchProducts(pagination.page - 1)}
            disabled={pagination.page === 0}
          >
            ← Prev
          </button>
          <span className="page-info">
            Page {pagination.page + 1} of {pagination.totalPages}
          </span>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => fetchProducts(pagination.page + 1)}
            disabled={pagination.page >= pagination.totalPages - 1}
          >
            Next →
          </button>
        </div>
      )}

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={editingProduct ? handleUpdate : handleCreate}
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowDeleteConfirm(null)}>
          <div className="modal-content glass-card confirm-dialog">
            <div className="confirm-icon">⚠️</div>
            <h2>Delete Product?</h2>
            <p>This action cannot be undone. Are you sure you want to delete this product?</p>
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(showDeleteConfirm)}
                id="confirm-delete-btn"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
