function ProductCard({ product, action }) {
  return (
    <article className="product-card">
      <div className="product-card-media">
        <img src={product.image} alt={product.name} />
        <span className="product-badge">{product.category}</span>
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <div>
            <strong>Rs. {product.price}</strong>
            <span className="product-stock">{product.stock} in stock</span>
          </div>
          <span className="product-tag">Fast delivery</span>
        </div>
        <div className="product-card-action">{action}</div>
      </div>
    </article>
  );
}

export default ProductCard;
