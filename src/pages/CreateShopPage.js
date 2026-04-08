import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ShopForm from '../components/ShopForm';
import { createShop } from '../services/api';
import { validateProducts, validateShop } from '../utils/validation';

const initialShop = {
  shopName: '',
  ownerName: '',
  phone: '',
  address: '',
  products: [
    { name: '', price: '', image: '' },
  ],
};

export default function CreateShopPage() {
  const [shopData, setShopData] = useState(initialShop);
  const [errors, setErrors] = useState({});
  const [productErrors, setProductErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedDraft = window.localStorage.getItem('draftShop');
    if (savedDraft) {
      try {
        setShopData(JSON.parse(savedDraft));
      } catch (error) {
        console.warn('Unable to restore draft shop');
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('draftShop', JSON.stringify(shopData));
  }, [shopData]);

  const updateField = (field, value) => {
    setShopData((prev) => ({ ...prev, [field]: value }));
  };

  const updateProduct = (index, field, value) => {
    setShopData((prev) => {
      const products = [...prev.products];
      products[index] = { ...products[index], [field]: value };
      return { ...prev, products };
    });
  };

  const addProduct = () => {
    setShopData((prev) => ({
      ...prev,
      products: [...prev.products, { name: '', price: '', image: '' }],
    }));
  };

  const removeProduct = (index) => {
    setShopData((prev) => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    const shopErrors = validateShop(shopData);
    const productErrors = validateProducts(shopData.products);
    const hasProductErrors = productErrors.some((item) => Object.keys(item).length > 0);

    setErrors(shopErrors);
    setProductErrors(productErrors);

    return Object.keys(shopErrors).length === 0 && !hasProductErrors;
  };

  const handlePreview = () => {
    if (!validateForm()) return;
    navigate('/preview', { state: { shopData } });
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setLoading(true);

    try {
      const created = await createShop(shopData);
      window.localStorage.removeItem('draftShop');
      navigate(`/shop/${created._id}`);
    } catch (error) {
      alert(error.message || 'Unable to create shop.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ShopForm
        shopData={shopData}
        errors={errors}
        productErrors={productErrors}
        onChange={updateField}
        onProductChange={updateProduct}
        onAddProduct={addProduct}
        onRemoveProduct={removeProduct}
        onPreview={handlePreview}
        onSubmit={handleSubmit}
        loading={loading}
      />
      <div className="alert alert-info">
        Tip: Preview your shop before publishing. After publish, share the generated link with customers.
      </div>
    </div>
  );
}
