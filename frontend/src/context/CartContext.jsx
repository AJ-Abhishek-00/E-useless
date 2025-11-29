import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const STORAGE_KEY = 'guest_cart';

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  // Load server cart when logged in
  useEffect(() => {
    const fetchCart = async () => {
      if (!user) return;
      try {
        const res = await api.get('/cart');
        const apiItems =
          res.data?.items?.map((i) => ({
            product: i.product._id,
            name: i.product.name,
            price: i.product.price,
            image: i.product.image,
            size: i.size,
            qty: i.qty
          })) || [];
        setItems(apiItems);
        localStorage.removeItem(STORAGE_KEY);
      } catch (err) {
        console.error('Error loading cart:', err);
      }
    };
    fetchCart();
  }, [user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, user]);

  const addItem = async (product, size, qty = 1) => {
    if (user) {
      const res = await api.post('/cart/add', {
        productId: product._id,
        size,
        qty
      });
      const apiItems =
        res.data?.items?.map((i) => ({
          product: i.product._id,
          name: i.product.name,
          price: i.product.price,
          image: i.product.image,
          size: i.size,
          qty: i.qty
        })) || [];
      setItems(apiItems);
    } else {
      setItems((prev) => {
        const idx = prev.findIndex(
          (it) => it.product === product._id && it.size === size
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + qty };
          return updated;
        }
        return [
          ...prev,
          {
            product: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            qty
          }
        ];
      });
    }
  };

  const updateItem = async (item, newQty) => {
    if (user) {
      const res = await api.put('/cart/update', {
        productId: item.product,
        size: item.size,
        qty: newQty
      });
      const apiItems =
        res.data?.items?.map((i) => ({
          product: i.product._id,
          name: i.product.name,
          price: i.product.price,
          image: i.product.image,
          size: i.size,
          qty: i.qty
        })) || [];
      setItems(apiItems);
    } else {
      setItems((prev) =>
        prev
          .map((it) =>
            it.product === item.product && it.size === item.size
              ? { ...it, qty: newQty }
              : it
          )
          .filter((it) => it.qty > 0)
      );
    }
  };

  const removeItem = async (item) => {
    if (user) {
      const res = await api.delete('/cart/remove', {
        data: { productId: item.product, size: item.size }
      });
      const apiItems =
        res.data?.items?.map((i) => ({
          product: i.product._id,
          name: i.product.name,
          price: i.product.price,
          image: i.product.image,
          size: i.size,
          qty: i.qty
        })) || [];
      setItems(apiItems);
    } else {
      setItems((prev) =>
        prev.filter(
          (it) => !(it.product === item.product && it.size === item.size)
        )
      );
    }
  };

  const clearCart = () => {
    setItems([]);
    if (!user) {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const total = items.reduce((sum, it) => sum + it.qty * it.price, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, updateItem, removeItem, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
