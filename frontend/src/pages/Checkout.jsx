import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const Checkout = () => {
  const { user } = useAuth();
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  const handlePlaceOrder = async () => {
    if (!user) {
      setMessage('Please login to place order.');
      return;
    }
    try {
      const res = await api.post('/orders');
      clearCart();
      navigate(`/order/${res.data._id}`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to place order');
    }
  };

  return (
    <div className="container">
      <h2>Checkout</h2>
      <h3>Order Summary</h3>
      <ul>
        {items.map((item) => (
          <li key={item.product + item.size}>
            {item.name} ({item.size}) x{item.qty} - ₹
            {item.price * item.qty}
          </li>
        ))}
      </ul>
      <h3>Total: ₹{total}</h3>
      <button className="btn" onClick={handlePlaceOrder}>
        Place Order
      </button>
      {message && (
        <p style={{ marginTop: '0.5rem', color: '#dc2626' }}>{message}</p>
      )}
    </div>
  );
};

export default Checkout;
