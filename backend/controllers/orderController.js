const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { sendOrderEmail } = require('../utils/sendEmail');

const createOrder = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const cart = await Cart.findOne({ user: userId }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Optional stock check (basic)
    for (const item of cart.items) {
      if (item.product.stock < item.qty) {
        return res.status(400).json({
          message: `Insufficient stock for ${item.product.name}`
        });
      }
    }

    // Deduct stock
    for (const item of cart.items) {
      const product = await Product.findById(item.product._id);
      product.stock -= item.qty;
      await product.save();
    }

    const items = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      size: item.size,
      qty: item.qty,
      price: item.product.price
    }));

    const totalPrice = items.reduce(
      (sum, item) => sum + item.qty * item.price,
      0
    );

    const order = await Order.create({
      user: userId,
      items,
      totalPrice
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    // Send email (async but don't block response)
    sendOrderEmail(order, req.user).catch((err) =>
      console.error('Error sending email:', err)
    );

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('items.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrder, getOrderById };
