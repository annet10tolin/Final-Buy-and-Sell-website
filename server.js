require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'db.json');

// MongoDB Connection
const connectDB = async () => {
    try {
        const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kju-marketplace';
        await mongoose.connect(URI);
        console.log('✓ MongoDB connected successfully');
    } catch (error) {
        console.error('✗ MongoDB connection error:', error.message);
        // Continue without MongoDB for now
        console.log('⚠ Running in JSON-based mode (no MongoDB)');
    }
};

connectDB();

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Helper to read DB (JSON fallback)
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { users: [], products: [], messages: [], reports: [] };
    }
};

// Helper to write DB (JSON fallback)
const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// ========== REGISTER ALL API ROUTES BEFORE STATIC FILES ==========

// Import auth routes
const authRoutes = require('./routes/auth');

// Auth routes
app.use('/api/auth', authRoutes);

// PRODUCT ENDPOINTS
app.get('/api/products', (req, res) => {
    const db = readDB();
    res.json(db.products);
});

app.post('/api/products', (req, res) => {
    const product = req.body;
    const db = readDB();
    product.id = Date.now();
    db.products.unshift(product);
    writeDB(db);
    res.json({ success: true, product });
});

app.delete('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const db = readDB();
    const productIndex = db.products.findIndex(p => p.id == id);
    
    if (productIndex === -1) {
        return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    const deletedProduct = db.products.splice(productIndex, 1)[0];
    writeDB(db);
    res.json({ success: true, message: 'Product deleted successfully', product: deletedProduct });
});

// MESSAGE ENDPOINTS
app.get('/api/messages/:productId', (req, res) => {
    const { productId } = req.params;
    const db = readDB();
    const productMessages = db.messages.filter(m => m.productId == productId);
    res.json(productMessages);
});

app.post('/api/messages', (req, res) => {
    const { productId, sender, text } = req.body;
    const db = readDB();
    const newMessage = { id: Date.now(), productId, sender, text, timestamp: new Date().toISOString() };
    db.messages.push(newMessage);
    writeDB(db);
    res.json({ success: true, message: newMessage });
});

// ADMIN ENDPOINTS
app.get('/api/admin/stats', (req, res) => {
    const db = readDB();
    const stats = [
        { label: 'Total Listings', value: db.products.length.toString() },
        { label: 'Active Users', value: db.users.length.toString() },
        { label: 'Pending Reports', value: db.reports.filter(r => r.status === 'Open').length.toString() },
        { label: 'Verified Sellers', value: '85%' }
    ];
    res.json({ stats, reports: db.reports });
});

// ========== PAGE ROUTES (BEFORE STATIC FILES) ==========
app.get('/sell', (req, res) => {
    res.sendFile(path.join(__dirname, 'sell.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

// ========== NOW SERVE STATIC FILES (AFTER ALL API ROUTES) ==========
app.use(express.static(__dirname));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
