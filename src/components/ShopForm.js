import ProductList from './ProductList';

export default function ShopForm({ shopData, errors, productErrors = [], onChange, onProductChange, onAddProduct, onRemoveProduct, onPreview, onSubmit, loading }) {
  return (
    <div className="card form-card p-4 mb-4">
      <h2 className="h4 page-title">Create your mini shop</h2>
      <div className="mb-3">
        <label className="form-label">Shop Name</label>
        <input
          type="text"
          className={`form-control ${errors.shopName ? 'is-invalid' : ''}`}
          value={shopData.shopName}
          onChange={(e) => onChange('shopName', e.target.value)}
          placeholder="My local shop"
        />
        {errors.shopName && <div className="invalid-feedback">{errors.shopName}</div>}
      </div>
      <div className="mb-3 row gx-3">
        <div className="col-md-6">
          <label className="form-label">Owner Name</label>
          <input
            type="text"
            className={`form-control ${errors.ownerName ? 'is-invalid' : ''}`}
            value={shopData.ownerName}
            onChange={(e) => onChange('ownerName', e.target.value)}
            placeholder="Owner"
          />
          {errors.ownerName && <div className="invalid-feedback">{errors.ownerName}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label">Phone Number</label>
          <input
            type="tel"
            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
            value={shopData.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+1 555 123 4567"
          />
          {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
        </div>
      </div>
      <div className="mb-4">
        <label className="form-label">Address</label>
        <textarea
          rows="2"
          className={`form-control ${errors.address ? 'is-invalid' : ''}`}
          value={shopData.address}
          onChange={(e) => onChange('address', e.target.value)}
          placeholder="Shop location"
        />
        {errors.address && <div className="invalid-feedback">{errors.address}</div>}
      </div>

      <ProductList products={shopData.products} productErrors={productErrors} onProductChange={onProductChange} onRemoveProduct={onRemoveProduct} />
      {errors.products && <div className="text-danger mb-3">{errors.products}</div>}
      <div className="mb-4">
        <button type="button" className="btn btn-outline-primary" onClick={onAddProduct}>
          + Add product
        </button>
      </div>

      <div className="d-flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={onSubmit} disabled={loading}>
          {loading ? 'Saving...' : 'Publish shop'}
        </button>
        <button className="btn btn-outline-secondary" onClick={onPreview}>
          Preview shop
        </button>
      </div>
    </div>
  );
}
