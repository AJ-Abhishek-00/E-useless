const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Cart = require('../models/Cart');

const generateToken = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill all fields' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password });

    generateToken(res, user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email
    });
  } catch (err) {
    next(err);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password, guestCartItems } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    generateToken(res, user._id);

    // Merge guest cart into DB cart
    if (Array.isArray(guestCartItems) && guestCartItems.length > 0) {
      let cart = await Cart.findOne({ user: user._id });
      if (!cart) {
        cart = await Cart.create({ user: user._id, items: [] });
      }

      guestCartItems.forEach((item) => {
        const existingIndex = cart.items.findIndex(
          (ci) =>
            ci.product.toString() === item.product &&
            ci.size === item.size
        );
        if (existingIndex > -1) {
          cart.items[existingIndex].qty += item.qty;
        } else {
          cart.items.push({
            product: item.product,
            size: item.size,
            qty: item.qty
          });
        }
      });

      await cart.save();
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email
    });
  } catch (err) {
    next(err);
  }
};

const logoutUser = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0)
  });
  res.json({ message: 'Logged out' });
};

const getProfile = async (req, res) => {
  const user = req.user;
  res.json({
    _id: user._id,
    name: user.name,
    email: user.email
  });
};

module.exports = { registerUser, loginUser, logoutUser, getProfile };
