import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} />
        <h4>{product.name}</h4>
      </Link>
      <p>₹{product.price}</p>
      <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
        {product.category}
      </p>
    </div>
  );
};

export default ProductCard;
