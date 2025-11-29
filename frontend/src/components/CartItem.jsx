import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateItem, removeItem } = useCart();

  return (
    <div
      className="card"
      style={{ display: 'flex', marginBottom: '0.5rem', alignItems: 'center' }}
    >
      <img
        src={item.image}
        alt={item.name}
        style={{ width: '80px', height: '80px', objectFit: 'cover', marginRight: '0.75rem' }}
      />
      <div style={{ flex: 1 }}>
        <h4>{item.name}</h4>
        <p>Size: {item.size}</p>
        <p>Price: ₹{item.price}</p>
        <div>
          <button
            className="btn btn-secondary"
            onClick={() => updateItem(item, Math.max(1, item.qty - 1))}
          >
            -
          </button>
          <span style={{ margin: '0 0.5rem' }}>{item.qty}</span>
          <button
            className="btn"
            onClick={() => updateItem(item, item.qty + 1)}
          >
            +
          </button>
          <button
            className="btn btn-secondary"
            style={{ marginLeft: '0.5rem' }}
            onClick={() => removeItem(item)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
