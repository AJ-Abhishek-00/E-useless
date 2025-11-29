import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div>
        <Link to="/">Pasovit Clothing</Link>
      </div>
      <div>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({items.length})</Link>
        {user ? (
          <>
            <span style={{ marginLeft: '1rem' }}>Hi, {user.name}</span>
            <button
              className="btn btn-secondary"
              style={{ marginLeft: '0.5rem' }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link style={{ marginLeft: '0.5rem' }} to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
