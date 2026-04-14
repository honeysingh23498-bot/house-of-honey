import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event, validationMessage) => {
    event.preventDefault();
    if (validationMessage) return;

    try {
      setError('');
      await register(form);
      navigate('/shop');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="auth-page container">
      <AuthForm
        title="Create your account"
        subtitle="Register as a customer. Promote a user to admin directly in the database when needed."
        mode="register"
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        error={error}
        loading={loading}
      />
    </section>
  );
}

export default RegisterPage;
