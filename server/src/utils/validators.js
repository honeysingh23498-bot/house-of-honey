export function validateAuthPayload({ name, email, password }, isRegister = false) {
  if (isRegister && !name?.trim()) {
    return 'Name is required';
  }

  if (!email?.trim() || !/\S+@\S+\.\S+/.test(email)) {
    return 'A valid email is required';
  }

  if (!password || password.length < 6) {
    return 'Password must be at least 6 characters long';
  }

  return '';
}

export function validateProductPayload({ name, description, category, price, stock, image }) {
  if (!name?.trim() || !description?.trim() || !category || !image?.trim()) {
    return 'All product fields are required';
  }

  if (Number(price) < 0 || Number(stock) < 0) {
    return 'Price and stock must be zero or greater';
  }

  return '';
}

export function validateOrderPayload({ items, shippingAddress }) {
  if (!Array.isArray(items) || !items.length) {
    return 'At least one order item is required';
  }

  if (!shippingAddress?.fullName || !shippingAddress?.phone || !shippingAddress?.city || !shippingAddress?.addressLine) {
    return 'Complete shipping address is required';
  }

  if (items.some((item) => !item.productId || Number(item.quantity) < 1)) {
    return 'Each order item must include a productId and quantity';
  }

  return '';
}
