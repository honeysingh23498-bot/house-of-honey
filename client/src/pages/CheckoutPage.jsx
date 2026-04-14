import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';

const initialForm = {
  shippingAddress: {
    fullName: '',
    phone: '',
    city: '',
    addressLine: '',
  },
};

function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { token, user } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const selectedProductId = useMemo(() => searchParams.get('productId') || '', [searchParams]);

  useEffect(() => {
    const loadProduct = async () => {
      if (!selectedProductId) return;

      try {
        const data = await api.get(`/products/${selectedProductId}`);
        setSelectedProduct(data.product);
      } catch (err) {
        setSelectedProduct(null);
      }
    };

    loadProduct();
  }, [selectedProductId]);

  const checkoutItems = useMemo(() => {
    if (cartItems.length) {
      return cartItems;
    }

    return selectedProduct ? [{ ...selectedProduct, quantity: 1 }] : [];
  }, [cartItems, selectedProduct]);

  const checkoutTotal = useMemo(
    () => (cartItems.length ? cartTotal : checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0)),
    [cartItems.length, cartTotal, checkoutItems]
  );

  const updateAddress = (key, value) => {
    setForm({
      ...form,
      shippingAddress: {
        ...form.shippingAddress,
        [key]: value,
      },
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { fullName, phone, city, addressLine } = form.shippingAddress;
    if (!fullName || !phone || !city || !addressLine) {
      setError('All shipping fields are required.');
      return;
    }

    if (!checkoutItems.length) {
      setError('No product selected for checkout.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await api.send('/orders', 'POST', {
        shippingAddress: form.shippingAddress,
        items: checkoutItems.map((item) => ({
          productId: item._id,
          quantity: item.quantity,
        })),
      }, token);
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container section-space">
      <div className="checkout-shell glass-shell">
        <div className="panel checkout-layout">
          <div>
            <p className="eyebrow">Secure checkout</p>
            <h1>Shipping details</h1>
            <p>Logged in as {user?.name}. Review your selected products and finish the order in one clean flow.</p>

            <div className="checkout-stack">
              {checkoutItems.map((item) => (
                <div className="checkout-product" key={item._id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.category}</p>
                    <span>Rs. {item.price} x {item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="form-panel" onSubmit={handleSubmit}>
            <label>
              Full name
              <input value={form.shippingAddress.fullName} onChange={(e) => updateAddress('fullName', e.target.value)} />
            </label>
            <label>
              Phone number
              <input value={form.shippingAddress.phone} onChange={(e) => updateAddress('phone', e.target.value)} />
            </label>
            <label>
              City
              <input value={form.shippingAddress.city} onChange={(e) => updateAddress('city', e.target.value)} />
            </label>
            <label>
              Address line
              <textarea rows="4" value={form.shippingAddress.addressLine} onChange={(e) => updateAddress('addressLine', e.target.value)} />
            </label>

            <div className="summary-line checkout-total-line">
              <span>Total payable</span>
              <strong>Rs. {checkoutTotal}</strong>
            </div>

            {error && <div className="form-error">{error}</div>}
            <button className="primary-button" disabled={loading} type="submit">{loading ? 'Placing order...' : 'Place order'}</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default CheckoutPage;
