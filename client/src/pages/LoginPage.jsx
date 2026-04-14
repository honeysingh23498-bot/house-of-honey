import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (event, validationMessage) => {
    event.preventDefault();
    if (validationMessage) return;

    try {
      setError('');
      await login(form);
      navigate(location.state?.from || '/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="auth-page container">
      <AuthForm
        title="Welcome back"
        subtitle="Login to place orders or access the admin dashboard."
        mode="login"
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        error={error}
        loading={loading}
      />
    </section>
  );
}

export default LoginPage;
