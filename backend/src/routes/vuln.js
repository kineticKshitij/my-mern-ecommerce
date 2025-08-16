const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// Vulnerable search endpoint intentionally left permissive for practice.
// If `q` is JSON, it will be parsed as a Mongo filter (demonstrates NoSQL injection risks).
router.get('/search', async (req, res) => {
    const q = req.query.q || '';
    try {
        let filter = {};
        if (q.trim().startsWith('{')) {
            // intentionally permissive: parse client-sent JSON into Mongo filter
            filter = JSON.parse(q);
        } else if (q) {
            // basic substring match
            filter = { name: { $regex: q, $options: 'i' } };
        }
        const results = await Product.find(filter).limit(100);
        res.json(results);
    } catch (err) {
        res.status(400).json({ message: 'Invalid query', error: err.message });
    }
});

module.exports = router;
