import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchShop } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ShopPage from '../components/ShopPage';

export default function PublicShopPage() {
  const { id } = useParams();
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadShop = async () => {
      setLoading(true);
      try {
        const data = await fetchShop(id);
        setShop(data);
      } catch (err) {
        setError(err.message || 'Unable to load shop.');
      } finally {
        setLoading(false);
      }
    };
    loadShop();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!shop) {
    return <div className="alert alert-warning">Shop not found.</div>;
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="h4 page-title">{shop.shopName}</h2>
        <p className="text-muted">Welcome to the mini shop page for {shop.ownerName}.</p>
      </div>
      <ShopPage shop={shop} currentUrl={window.location.href} />
    </div>
  );
}
