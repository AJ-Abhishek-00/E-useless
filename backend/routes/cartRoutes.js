const express = require('express');
const {
  getUserCart,
  addToCart,
  updateCartItem,
  removeCartItem
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/', getUserCart);
router.post('/add', addToCart);
router.put('/update', updateCartItem);
router.delete('/remove', removeCartItem);

module.exports = router;
