const express = require('express');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Create order
router.post('/', protect, async (req, res) => {
    const order = await Order.create({ user: req.user._id, ...req.body });
    res.status(201).json(order);
});

// Get orders for user
router.get('/myorders', protect, async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).populate('orderItems.product');
    res.json(orders);
});

module.exports = router;
