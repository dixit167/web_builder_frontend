export function validateShop(shop) {
  const errors = {};

  if (!shop.shopName?.trim()) {
    errors.shopName = 'Shop name is required.';
  }
  if (!shop.ownerName?.trim()) {
    errors.ownerName = 'Owner name is required.';
  }
  if (!shop.phone?.trim()) {
    errors.phone = 'Phone number is required.';
  }
  if (!shop.address?.trim()) {
    errors.address = 'Address is required.';
  }
  if (!Array.isArray(shop.products) || shop.products.length === 0) {
    errors.products = 'Add at least one product to continue.';
  }

  return errors;
}

export function validateProducts(products) {
  const productErrors = products.map((product) => {
    const item = {};
    if (!product.name?.trim()) {
      item.name = 'Product name is required.';
    }
    if (!product.price?.trim()) {
      item.price = 'Price is required.';
    } else if (Number(product.price) <= 0 || Number.isNaN(Number(product.price))) {
      item.price = 'Enter a valid price.';
    }
    if (!product.image?.trim()) {
      item.image = 'Image URL is required.';
    }
    return item;
  });

  return productErrors;
}
