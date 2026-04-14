import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <section className="container section-space">
      <SectionHeading
        eyebrow="Cart"
        title="Your selected pieces"
        subtitle="Adjust quantity, remove products, or continue directly into secure checkout."
      />

      {!cartItems.length ? (
        <div className="panel empty-state glass-shell">
          <h3>Your cart is empty</h3>
          <p>Add some products from the shop to build your order.</p>
          <Link className="primary-button" to="/shop">Go to Shop</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="panel table-panel glass-shell">
            <div className="table-list">
              {cartItems.map((item) => (
                <div className="table-row cart-row" key={item._id}>
                  <div className="inventory-item">
                    <img src={item.image} alt={item.name} className="inventory-thumb" />
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.category} | Rs. {item.price}</p>
                      <span>{item.stock} available</span>
                    </div>
                  </div>
                  <div className="row-actions cart-actions">
                    <input
                      type="number"
                      min="1"
                      max={item.stock}
                      value={item.quantity}
                      onChange={(event) => updateQuantity(item._id, Number(event.target.value))}
                    />
                    <button className="danger-button" type="button" onClick={() => removeFromCart(item._id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="panel order-summary glass-shell">
            <p className="eyebrow">Summary</p>
            <h3>Ready to checkout</h3>
            <div className="summary-line">
              <span>Items</span>
              <strong>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</strong>
            </div>
            <div className="summary-line">
              <span>Total</span>
              <strong>Rs. {cartTotal}</strong>
            </div>
            <Link className="primary-button full-width" to="/checkout">Proceed to checkout</Link>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;
