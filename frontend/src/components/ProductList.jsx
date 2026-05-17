const ProductList = ({ products, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <span className="loading-text">Loading products...</span>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📦</div>
        <h3>No products found</h3>
        <p>Click "Add Product" to create your first product.</p>
      </div>
    );
  }

  const defaultImage = 'data:image/svg+xml,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="180" viewBox="0 0 400 180">
      <rect width="400" height="180" fill="#1a1f36"/>
      <text x="200" y="95" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="16">No Image</text>
    </svg>
  `);

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div className="product-card glass-card" key={product.id}>
          <img
            className="product-image"
            src={product.imageUrl || defaultImage}
            alt={product.name}
            onError={(e) => { e.target.src = defaultImage; }}
          />
          <div className="product-info">
            <h3 className="product-name">{product.name}</h3>
            <p className="product-description">{product.description || 'No description'}</p>
            <div className="product-meta">
              <span className="product-price">${product.price?.toFixed(2)}</span>
              <span className="product-quantity">Stock: {product.quantity}</span>
            </div>
            <div className="product-actions">
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => onEdit(product)}
                id={`edit-product-${product.id}`}
              >
                ✏️ Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(product.id)}
                id={`delete-product-${product.id}`}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
