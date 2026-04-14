import { useMemo } from 'react';

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

function AuthForm({ title, subtitle, mode, form, setForm, onSubmit, error, loading }) {
  const validationMessage = useMemo(() => {
    if (!form.email || !form.password) return 'Email and password are required.';
    if (!validateEmail(form.email)) return 'Enter a valid email address.';
    if (form.password.length < 6) return 'Password should be at least 6 characters.';
    if (mode === 'register' && !form.name.trim()) return 'Name is required.';
    return '';
  }, [form, mode]);

  return (
    <form className="auth-card" onSubmit={(event) => onSubmit(event, validationMessage)}>
      <p className="eyebrow">House of Honey</p>
      <h1>{title}</h1>
      <p>{subtitle}</p>

      {mode === 'register' && (
        <label>
          Full name
          <input
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Enter your full name"
          />
        </label>
      )}

      <label>
        Email
        <input
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="you@example.com"
          type="email"
        />
      </label>

      <label>
        Password
        <input
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          placeholder="Minimum 6 characters"
          type="password"
        />
      </label>

      {(validationMessage || error) && <div className="form-error">{validationMessage || error}</div>}

      <button className="primary-button full-width" disabled={loading || Boolean(validationMessage)} type="submit">
        {loading ? 'Please wait...' : mode === 'register' ? 'Create account' : 'Login'}
      </button>
    </form>
  );
}

export default AuthForm;
