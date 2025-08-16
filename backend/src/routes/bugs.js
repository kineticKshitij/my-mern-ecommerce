const express = require('express');
const BugReport = require('../models/BugReport');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// Public: submit a bug report
router.post('/', async (req, res) => {
    try {
        const { title, description, proof, reporterEmail, severity, public: isPublic } = req.body;
        const bug = await BugReport.create({ title, description, proof, reporterEmail, severity, public: isPublic !== undefined ? isPublic : true });
        res.status(201).json(bug);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

// Public: list publicly visible reported bugs
router.get('/public', async (req, res) => {
    try {
        const list = await BugReport.find({ public: true }).sort({ createdAt: -1 }).limit(50);
        res.json(list);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

// Admin: list all reports
router.get('/', protect, admin, async (req, res) => {
    try {
        const list = await BugReport.find().sort({ createdAt: -1 });
        res.json(list);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
