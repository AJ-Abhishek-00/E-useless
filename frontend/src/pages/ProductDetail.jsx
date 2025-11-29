import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setSize(res.data.sizes?.[0] || '');
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleAddToCart = async () => {
    if (!size) {
      setMessage('Please select a size');
      return;
    }
    await addItem(product, size, 1);
    setMessage('Added to cart!');
  };

  if (!product) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '280px', borderRadius: '0.75rem' }}
        />
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <h3>₹{product.price}</h3>
          <p>Category: {product.category}</p>
          <div className="form-group">
            <label>Select Size</label>
            <br />
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <button className="btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
          {message && (
            <p style={{ marginTop: '0.5rem', color: '#16a34a' }}>{message}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
