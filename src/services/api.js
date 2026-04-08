const API_BASE = process.env.REACT_APP_API_URL || '';

export async function createShop(shopData) {
  const response = await fetch(`${API_BASE}/api/shop`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(shopData),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Unable to save shop.');
  }

  return response.json();
}

export async function fetchShop(shopId) {
  const response = await fetch(`${API_BASE}/api/shop/${shopId}`);
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Unable to load shop.');
  }
  return response.json();
}
