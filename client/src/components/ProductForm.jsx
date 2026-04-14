function ProductForm({ form, setForm, onSubmit, loading, error, onCancel }) {
  return (
    <form className="panel form-panel" onSubmit={onSubmit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h3>{form._id ? 'Edit product' : 'Add product'}</h3>
        </div>
        {form._id && <button type="button" className="ghost-button" onClick={onCancel}>Cancel</button>}
      </div>

      <div className="form-grid">
        <label>
          Product name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label>
          Category
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="Women">Women</option>
            <option value="Men">Men</option>
            <option value="Accessories">Accessories</option>
          </select>
        </label>
        <label>
          Price
          <input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        </label>
        <label>
          Stock
          <input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
        </label>
      </div>

      <label>
        Image URL
        <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
      </label>

      <label>
        Description
        <textarea rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
      </label>

      {error && <div className="form-error">{error}</div>}

      <button className="primary-button" disabled={loading} type="submit">
        {loading ? 'Saving...' : form._id ? 'Update product' : 'Create product'}
      </button>
    </form>
  );
}

export default ProductForm;
