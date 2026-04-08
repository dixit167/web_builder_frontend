import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PreviewCard from '../components/PreviewCard';

export default function PreviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [shop, setShop] = useState(null);

  useEffect(() => {
    const savedShop = location.state?.shopData || JSON.parse(window.localStorage.getItem('draftShop') || 'null');
    if (savedShop) {
      setShop(savedShop);
    } else {
      navigate('/', { replace: true });
    }
  }, [location.state, navigate]);

  if (!shop) {
    return null;
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="h4 page-title">Shop preview</h2>
        <p className="text-muted">Review how the shop page will look before publishing.</p>
      </div>
      <PreviewCard shop={shop} />
      <div className="d-flex gap-2">
        <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
          Back to edit
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Edit form</button>
      </div>
    </div>
  );
}
