import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((res) => setOrder(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!order) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h2>Order Placed Successfully!</h2>
      <p>Order ID: {order._id}</p>
      <p>Date: {new Date(order.orderDate).toLocaleDateString()}</p>
      <h3>Items:</h3>
      <ul>
        {order.items.map((item) => (
          <li key={item.product + item.size}>
            {item.name} ({item.size}) x{item.qty} - ₹
            {item.price * item.qty}
          </li>
        ))}
      </ul>
      <h3>Total: ₹{order.totalPrice}</h3>
      <p>Thank you for shopping with Pasovit Clothing.</p>
      <Link to="/products" className="btn">
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;
