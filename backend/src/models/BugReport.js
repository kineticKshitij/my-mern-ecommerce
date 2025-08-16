const mongoose = require('mongoose');

const bugReportSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    proof: { type: String },
    reporterEmail: { type: String },
    severity: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
    resolved: { type: Boolean, default: false },
    public: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('BugReport', bugReportSchema);
