export default function PreviewCard({ shop }) {
  return (
    <div className="card preview-card p-4 mb-4">
      <div className="row gy-4">
        <div className="col-lg-5">
          <div className="shop-banner mb-3" />
          <div className="px-3 py-4 text-center border rounded-3">
            <h4>{shop.shopName || 'Your shop name'}</h4>
            <p className="mb-1 text-muted">{shop.ownerName || 'Owner name'}</p>
            <p className="text-muted small">{shop.address || 'Shop address'}</p>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="row gx-3 gy-3">
            {shop.products.map((product, index) => (
              <div key={index} className="col-md-6 product-item">
                <img className="product-image mb-2" src={product.image || 'https://via.placeholder.com/400x300?text=Product'} alt={product.name || `Product ${index + 1}`} />
                <div>
                  <h6 className="mb-1">{product.name || 'Product name'}</h6>
                  <p className="mb-1 text-muted">{product.price ? `$${Number(product.price).toFixed(2)}` : 'Price'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
