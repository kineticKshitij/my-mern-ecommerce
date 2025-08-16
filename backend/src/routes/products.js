const express = require('express');
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// GET /api/products
router.get('/', async (req, res) => {
    const products = await Product.find({});
    res.json(products);
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
});

// POST create product (admin)
router.post('/', protect, admin, async (req, res) => {
    const p = await Product.create(req.body);
    res.status(201).json(p);
});

module.exports = router;
