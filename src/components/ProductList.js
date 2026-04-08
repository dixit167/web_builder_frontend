export default function ProductList({ products, productErrors = [], onProductChange, onRemoveProduct }) {
  return (
    <div className="mb-4">
      <h6 className="mb-3">Products</h6>
      {products.map((product, index) => {
        const errors = productErrors[index] || {};
        return (
          <div key={index} className="mb-3 product-input-group row gx-2 align-items-end">
            <div className="col-md-4">
              <label className="form-label">Name</label>
              <input
                type="text"
                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                value={product.name}
                onChange={(e) => onProductChange(index, 'name', e.target.value)}
                placeholder="Product name"
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>
            <div className="col-md-3">
              <label className="form-label">Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                value={product.price}
                onChange={(e) => onProductChange(index, 'price', e.target.value)}
                placeholder="0.00"
              />
              {errors.price && <div className="invalid-feedback">{errors.price}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label">Image URL</label>
              <input
                type="text"
                className={`form-control ${errors.image ? 'is-invalid' : ''}`}
                value={product.image}
                onChange={(e) => onProductChange(index, 'image', e.target.value)}
                placeholder="https://"
              />
              {errors.image && <div className="invalid-feedback">{errors.image}</div>}
            </div>
            <div className="col-md-1 text-end">
              <button type="button" className="btn btn-outline-danger btn-remove" onClick={() => onRemoveProduct(index)}>
                ×
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
