const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getUserCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      'items.product'
    );
    res.json(cart || { user: req.user._id, items: [] });
  } catch (err) {
    next(err);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, size, qty } = req.body;
    if (!productId || !size || !qty) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      (item) =>
        item.product.toString() === productId && item.size === size
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].qty += qty;
    } else {
      cart.items.push({ product: productId, size, qty });
    }

    await cart.save();
    const populated = await cart.populate('items.product');
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
};

const updateCartItem = async (req, res, next) => {
  try {
    const { productId, size, qty } = req.body;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const index = cart.items.findIndex(
      (item) =>
        item.product.toString() === productId && item.size === size
    );
    if (index === -1)
      return res.status(404).json({ message: 'Item not found in cart' });

    if (qty <= 0) {
      cart.items.splice(index, 1);
    } else {
      cart.items[index].qty = qty;
    }

    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (err) {
    next(err);
  }
};

const removeCartItem = async (req, res, next) => {
  try {
    const { productId, size } = req.body;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(
      (item) =>
        !(
          item.product.toString() === productId &&
          item.size === size
        )
    );

    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getUserCart,
  addToCart,
  updateCartItem,
  removeCartItem
};
