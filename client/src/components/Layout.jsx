import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Layout() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  return (
    <div className="app-shell">
      <div className="topbar">
        <span>House of Honey Luxe Drop</span>
        <span>3D-inspired fashion storefront experience</span>
        <span>Free shipping above Rs. 999</span>
      </div>

      <header className="site-header container glass-shell">
        <Link to="/" className="brand">
          <span className="brand-mark">HH</span>
          <div>
            <strong>House of Honey</strong>
            <small>Modern clothing studio</small>
          </div>
        </Link>

        <nav className="site-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/cart">Cart</NavLink>
          {user && <NavLink to="/orders">Orders</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        </nav>

        <div className="header-actions">
          <Link className="cart-chip" to="/cart">Cart <span>{cartCount}</span></Link>
          {user ? (
            <>
              <span className="user-chip">{user.name} ({user.role})</span>
              <button className="ghost-button" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="ghost-link" to="/login">Login</Link>
              <Link className="primary-button" to="/register">Create Account</Link>
            </>
          )}
        </div>
      </header>

      <Outlet />

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h3>House of Honey</h3>
            <p>Premium-looking clothing storefront with secure authentication, add-to-cart flow, admin inventory, and stylish browsing.</p>
          </div>
          <div>
            <h4>Collections</h4>
            <p>Women</p>
            <p>Men</p>
            <p>Accessories</p>
          </div>
          <div>
            <h4>Support</h4>
            <p>Fast checkout</p>
            <p>Easy returns</p>
            <p>Email support</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
