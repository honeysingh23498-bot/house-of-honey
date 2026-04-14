import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';

function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="container section-space" id="features">
        <SectionHeading
          eyebrow="Why House of Honey"
          title="A better flow for shoppers and admins"
          subtitle="The storefront now feels more complete with add-to-cart support, cleaner cards, stronger hierarchy, and a more premium visual direction."
        />

        <div className="feature-grid">
          <article className="panel feature-card luxury-panel">
            <h3>Add to cart flow</h3>
            <p>Customers can collect products first, then move to checkout in a cleaner and more natural buying journey.</p>
          </article>
          <article className="panel feature-card luxury-panel">
            <h3>3D-inspired interface</h3>
            <p>Layered glass panels, richer shadows, floating orbs, and sculpted product cards create a stronger fashion-brand impression.</p>
          </article>
          <article className="panel feature-card luxury-panel">
            <h3>Admin control</h3>
            <p>Manage products, watch orders, and keep the storefront inventory fresh with better visual context.</p>
          </article>
        </div>

        <div className="home-showcase">
          <article className="panel showcase-card">
            <p className="eyebrow">Look One</p>
            <h3>Glossy layers with a premium studio vibe</h3>
            <p>Sharper contrast, cleaner spacing, and elevated CTA placement make the site feel closer to a polished brand launch page.</p>
          </article>
          <article className="panel showcase-card accent-showcase">
            <p className="eyebrow">Look Two</p>
            <h3>Cart-first shopping made simple</h3>
            <p>Add products quickly, view totals, adjust quantities, and move into checkout with less friction.</p>
          </article>
        </div>
      </section>
    </>
  );
}

export default HomePage;
