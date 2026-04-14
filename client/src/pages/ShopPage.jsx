import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';

function ShopPage() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: 'All' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await api.get('/products');
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = filters.category === 'All' || product.category === filters.category;
      const matchesSearch = product.name.toLowerCase().includes(filters.search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, filters]);

  return (
    <section className="container section-space">
      <SectionHeading
        eyebrow="Shop"
        title="Curated pieces with a cleaner buying journey"
        subtitle="Explore all products, add favorites to cart, or jump straight into checkout from any card."
      />

      <div className="shop-toolbar panel glass-shell">
        <div className="toolbar-copy">
          <h3>Find your next fit</h3>
          <p>Search by name, switch category, and build your cart as you browse.</p>
        </div>
        <div className="toolbar-controls">
          <input
            placeholder="Search products"
            value={filters.search}
            onChange={(event) => setFilters({ ...filters, search: event.target.value })}
          />
          <select value={filters.category} onChange={(event) => setFilters({ ...filters, category: event.target.value })}>
            <option value="All">All categories</option>
            <option value="Women">Women</option>
            <option value="Men">Men</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>
      </div>

      <div className="category-pills">
        {['All', 'Women', 'Men', 'Accessories'].map((category) => (
          <button
            key={category}
            type="button"
            className={filters.category === category ? 'pill active-pill' : 'pill'}
            onClick={() => setFilters({ ...filters, category })}
          >
            {category}
          </button>
        ))}
      </div>

      {loading && <div className="panel">Loading products...</div>}
      {error && <div className="form-error">{error}</div>}

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            action={
              <div className="card-button-group">
                <button className="ghost-button full-width" type="button" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
                <Link className="primary-button full-width" to={`/checkout?productId=${product._id}`}>
                  Buy now
                </Link>
              </div>
            }
          />
        ))}
      </div>

      {!loading && !filteredProducts.length && (
        <div className="panel empty-state">
          <h3>No products matched</h3>
          <p>Try another search term or switch the category filter.</p>
        </div>
      )}
    </section>
  );
}

export default ShopPage;
