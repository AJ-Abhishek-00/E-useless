import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Login = () => {
  const { login, loading } = useAuth();
  const { items } = useCart();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const guestCartItems = items.map((i) => ({
      product: i.product,
      size: i.size,
      qty: i.qty
    }));
    const res = await login(email, password, guestCartItems);
    if (res.success) {
      const redirectTo = location.state?.from || '/';
      navigate(redirectTo);
    } else {
      setMessage(res.message);
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '320px' }}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        {message && (
          <p style={{ marginTop: '0.5rem', color: '#dc2626' }}>{message}</p>
        )}
      </form>
    </div>
  );
};

export default Login;
