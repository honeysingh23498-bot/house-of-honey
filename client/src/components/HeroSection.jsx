import { Link } from 'react-router-dom';

function HeroSection() {
  return (
    <section className="hero-section container">
      <div className="hero-copy">
        <p className="eyebrow">Future-ready fashion storefront</p>
        <h1>Luxury layers, 3D depth, and a sharper shopping flow.</h1>
        <p>
          House of Honey now blends sculpted cards, glossy gradients, floating panels, and smoother product discovery for a more premium clothing-brand feel.
        </p>
        <div className="hero-actions">
          <Link to="/shop" className="primary-button">Shop Collection</Link>
          <Link to="/cart" className="ghost-link">Open Cart</Link>
        </div>

        <div className="hero-stat-row">
          <article className="hero-stat glass-shell">
            <strong>10</strong>
            <span>featured products</span>
          </article>
          <article className="hero-stat glass-shell">
            <strong>3D</strong>
            <span>premium visual treatment</span>
          </article>
          <article className="hero-stat glass-shell">
            <strong>Fast</strong>
            <span>cart to checkout flow</span>
          </article>
        </div>
      </div>

      <div className="hero-grid">
        <div className="orb orb-one"></div>
        <div className="orb orb-two"></div>
        <article className="hero-card large-card tilt-card">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80" alt="Fashion hero" />
          <span className="floating-tag">House Signature Drop</span>
        </article>
        <article className="hero-card small-card tilt-card">
          <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80" alt="Editorial style" />
        </article>
        <article className="hero-note glass-shell">
          <p>Layered visuals</p>
          <strong>Designed to feel richer, cleaner, and more store-ready.</strong>
        </article>
      </div>
    </section>
  );
}

export default HeroSection;
