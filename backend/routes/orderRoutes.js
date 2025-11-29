const express = require('express');
const { createOrder, getOrderById } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', createOrder);
router.get('/:id', getOrderById);

module.exports = router;
