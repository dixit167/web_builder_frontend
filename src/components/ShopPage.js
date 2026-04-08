import { getWhatsAppLink } from '../utils/whatsapp';
import CopyLinkButton from './CopyLinkButton';

export default function ShopPage({ shop, currentUrl }) {
  return (
    <div className="card public-card p-4 mb-4">
      <div className="shop-hero mb-4 p-4">
        <h1 className="h3 mb-2">{shop.shopName}</h1>
        <p className="text-muted mb-3">{shop.address}</p>
        <div className="d-flex flex-wrap gap-2">
          <a className="btn btn-primary" href={`tel:${shop.phone}`}>
            Call owner
          </a>
          <a className="btn btn-success" href={getWhatsAppLink(shop.phone)} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          {currentUrl && <CopyLinkButton url={currentUrl} />}
        </div>
      </div>

      <div className="row gx-3 gy-4">
        {shop.products.map((product, index) => (
          <div key={index} className="col-md-6 product-item">
            <div className="card h-100 border-0 shadow-sm">
              <img className="product-image rounded-top" src={product.image || 'https://via.placeholder.com/400x300?text=Product'} alt={product.name} />
              <div className="card-body">
                <h5 className="card-title mb-2">{product.name}</h5>
                <p className="card-text text-muted">${Number(product.price).toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
