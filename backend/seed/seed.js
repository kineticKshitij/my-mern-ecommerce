// Simple seeder for products and admin user
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const Product = require('../src/models/Product');
const User = require('../src/models/User');

dotenv.config();
const connectDB = require('../src/config/db');

const products = [
    { name: 'Red T-Shirt', description: 'Comfortable cotton t-shirt', price: 19.99, countInStock: 20, category: 'Clothing' },
    { name: 'Blue Jeans', description: 'Classic denim jeans', price: 49.99, countInStock: 10, category: 'Clothing' },
    { name: 'Sneakers', description: 'Sport shoes', price: 79.99, countInStock: 5, category: 'Footwear' },
    // Vulnerable product (hint for bounty practice)
    { name: "Vulnerable Item - try searching with JSON filter", description: 'Contains a deliberate vulnerability endpoint for testing', price: 0.01, countInStock: 1, category: 'Security', flag: 'FLAG{demo_nosql_injection_2025}' },
    { name: 'Leather Belt', description: 'Genuine leather, brown', price: 24.99, countInStock: 15, category: 'Accessories' },
    { name: 'Baseball Cap', description: 'One size fits all', price: 12.99, countInStock: 30, category: 'Accessories' },
    { name: 'Wool Scarf', description: 'Warm winter scarf', price: 29.99, countInStock: 8, category: 'Clothing' },
    { name: 'Bluetooth Headphones', description: 'Wireless over-ear headphones', price: 129.99, countInStock: 7, category: 'Electronics' }
];

const seed = async () => {
    try {
        await connectDB();
        await Product.deleteMany();
        await User.deleteMany();
        const hashed = await bcrypt.hash('admin123', 10);
        const admin = await User.create({ name: 'Admin', email: 'admin@example.com', password: hashed, isAdmin: true });
        await Product.insertMany(products);
        // create a sample bug report to show in UI
        const BugReport = require('../src/models/BugReport');
        await BugReport.deleteMany();
        await BugReport.create({ title: 'Sample XSS on product page', description: 'Reflected XSS in product name field (demo).', proof: '<script>alert(1)</script>', reporterEmail: 'researcher@example.com', severity: 'low', public: true });
        console.log('Seeding done (products + sample bug)');
        process.exit(0);
    } catch (err) { console.error(err); process.exit(1); }
};

seed();
