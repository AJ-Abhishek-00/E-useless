import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { items, total } = useCart();
  const navigate = useNavigate();

  if (!items.length) {
    return (
      <div className="container">
        <h2>Your Cart is empty</h2>
        <Link to="/products" className="btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {items.map((item) => (
        <CartItem key={item.product + item.size} item={item} />
      ))}
      <h3>Total: ₹{total}</h3>
      <button className="btn" onClick={() => navigate('/checkout')}>
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
