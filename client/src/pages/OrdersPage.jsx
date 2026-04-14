import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const { token } = useAuth();

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await api.get('/orders/my-orders', token);
        setOrders(data.orders);
      } catch (err) {
        setError(err.message);
      }
    };

    loadOrders();
  }, [token]);

  return (
    <section className="container section-space">
      <div className="section-heading">
        <p className="eyebrow">My Orders</p>
        <h1>Track your recent purchases</h1>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="orders-grid">
        {orders.map((order) => (
          <article className="panel" key={order._id}>
            <h3>Order #{order._id.slice(-6)}</h3>
            <p>Status: {order.status}</p>
            <p>Total: Rs. {order.totalAmount}</p>
            <p>Items: {order.items.length}</p>
            <p>City: {order.shippingAddress.city}</p>
          </article>
        ))}
        {!orders.length && !error && <div className="panel">No orders found yet.</div>}
      </div>
    </section>
  );
}

export default OrdersPage;
