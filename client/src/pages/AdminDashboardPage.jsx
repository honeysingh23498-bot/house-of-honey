import { useEffect, useMemo, useState } from 'react';
import ProductForm from '../components/ProductForm';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const emptyProduct = {
  name: '',
  category: 'Women',
  price: '',
  stock: '',
  image: '',
  description: '',
};

function AdminDashboardPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      const [statsData, productData, orderData] = await Promise.all([
        api.get('/admin/stats', token),
        api.get('/products', token),
        api.get('/orders', token),
      ]);
      setStats(statsData);
      setProducts(productData.products);
      setOrders(orderData.orders);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [token]);

  const summaryCards = useMemo(() => {
    if (!stats) return [];
    return [
      { label: 'Revenue', value: `Rs. ${stats.revenue}` },
      { label: 'Products', value: stats.productCount },
      { label: 'Orders', value: stats.orderCount },
      { label: 'Customers', value: stats.customerCount },
    ];
  }, [stats]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (form._id) {
        await api.send(`/products/${form._id}`, 'PUT', payload, token);
      } else {
        await api.send('/products', 'POST', payload, token);
      }

      setForm(emptyProduct);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    try {
      await api.send(`/products/${productId}`, 'DELETE', {}, token);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await api.send(`/orders/${orderId}/status`, 'PATCH', { status }, token);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="container section-space admin-page">
      <div className="section-heading">
        <p className="eyebrow">Admin dashboard</p>
        <h1>Manage products and orders</h1>
        <p>Role-protected view for CRUD operations and order status updates.</p>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="stats-grid">
        {summaryCards.map((card) => (
          <article className="panel stat-card" key={card.label}>
            <p>{card.label}</p>
            <strong>{card.value}</strong>
          </article>
        ))}
      </div>

      <div className="admin-grid">
        <ProductForm form={form} setForm={setForm} onSubmit={handleSubmit} loading={loading} error={error} onCancel={() => setForm(emptyProduct)} />

        <div className="panel table-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Inventory</p>
              <h3>Products</h3>
            </div>
          </div>
          <div className="table-list">
            {products.map((product) => (
              <div className="table-row" key={product._id}>
                <div className="inventory-item">
                  <img src={product.image} alt={product.name} className="inventory-thumb" />
                  <div>
                    <strong>{product.name}</strong>
                    <p>{product.category} | Rs. {product.price}</p>
                    <span>{product.stock} units available</span>
                  </div>
                </div>
                <div className="row-actions">
                  <button className="ghost-button" onClick={() => setForm(product)}>Edit</button>
                  <button className="danger-button" onClick={() => handleDelete(product._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Orders</p>
            <h3>Recent orders</h3>
          </div>
        </div>
        <div className="table-list">
          {orders.map((order) => (
            <div className="table-row stacked" key={order._id}>
              <div>
                <strong>{order.user?.name || 'Customer'}</strong>
                <p>{order.shippingAddress.city} | Rs. {order.totalAmount}</p>
              </div>
              <div className="row-actions">
                <select value={order.status} onChange={(e) => updateOrderStatus(order._id, e.target.value)}>
                  <option value="pending">pending</option>
                  <option value="processing">processing</option>
                  <option value="shipped">shipped</option>
                  <option value="delivered">delivered</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AdminDashboardPage;
