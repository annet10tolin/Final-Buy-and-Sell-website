const express = require('express');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();
const DB_FILE = path.join(__dirname, '../db.json');

// Check if MongoDB is available
let mongoAvailable = false;
User.collection.getFullList = async () => {
    try {
        await User.findOne();
        mongoAvailable = true;
        return true;
    } catch {
        mongoAvailable = false;
        return false;
    }
};

// Helper functions for JSON fallback
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { users: [], products: [], messages: [], reports: [] };
    }
};

const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// Helper function to generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// Check MongoDB connection status
const isMongoConnected = async () => {
    try {
        await User.collection.db.admin().ping();
        mongoAvailable = true;
        return true;
    } catch {
        mongoAvailable = false;
        return false;
    }
};

// @route   POST /api/auth/signup
// @desc    Register a new user
// @access  Public
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password, name, phone } = req.body;

        // Validation
        if (!username || !email || !password || !name) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Try MongoDB first
        if (await isMongoConnected()) {
            // Check if user already exists
            const existingUser = await User.findOne({
                $or: [{ email }, { username }],
            });

            if (existingUser) {
                return res
                    .status(409)
                    .json({ message: 'Email or username already exists' });
            }

            // Create new user
            const user = new User({
                username,
                email,
                password,
                name,
                phone: phone || null,
            });

            await user.save();

            // Generate token
            const token = generateToken(user._id);

            return res.status(201).json({
                success: true,
                token,
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                },
            });
        }

        // Fallback to JSON
        console.log('📝 Using JSON database (fallback)');
        const db = readDB();

        if (db.users.find(u => u.username === username || u.email === email)) {
            return res
                .status(409)
                .json({ message: 'Email or username already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            id: Date.now().toString(),
            username,
            email,
            password: hashedPassword,
            name,
            phone: phone || null,
            role: 'user',
            createdAt: new Date().toISOString(),
        };

        db.users.push(newUser);
        writeDB(db);

        const token = generateToken(newUser.id);

        res.status(201).json({
            success: true,
            token,
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
                name: newUser.name,
                role: newUser.role,
            },
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'Server error during signup' });
    }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
    try {
        let { username, email, password } = req.body;

        // Validation
        if (!password || (!username && !email)) {
            return res
                .status(400)
                .json({
                    message: 'Please provide password and either username or email',
                });
        }

        // Normalize inputs (lowercase for case-insensitive search)
        username = username ? username.trim().toLowerCase() : undefined;
        email = email ? email.trim().toLowerCase() : undefined;

        // Try MongoDB first
        if (await isMongoConnected()) {
            // Build query for case-insensitive search
            let query = {};
            if (email) {
                query.email = email;
            } else if (username) {
                query.username = username;
            }

            // Find user by username or email
            const user = await User.findOne(query).select('+password');

            if (!user) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            // Check password
            const isMatch = await user.comparePassword(password);

            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            // Generate token
            const token = generateToken(user._id);

            return res.json({
                success: true,
                token,
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                },
            });
        }

        // Fallback to JSON
        console.log('📝 Using JSON database (fallback)');
        const db = readDB();
        const user = db.users.find(u => 
            (username && u.username === username) || 
            (email && u.email === email)
        );

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check password - handle both hashed and plain text passwords
        let isMatch = false;
        
        // Check if password looks like a bcrypt hash (starts with $2a$, $2b$, or $2y$)
        if (user.password && typeof user.password === 'string' && user.password.startsWith('$2')) {
            try {
                isMatch = await bcrypt.compare(password, user.password);
            } catch (err) {
                console.error('Bcrypt compare error:', err);
                isMatch = false;
            }
        } else {
            // Plain text comparison for legacy data
            isMatch = (user.password === password);
        }

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate token
        const token = generateToken(user.id);

        res.json({
            success: true,
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                name: user.name,
                role: user.role,
            },
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
});

// @route   GET /api/auth/me
// @desc    Get current logged-in user
// @access  Private
router.get('/me', protect, async (req, res) => {
    try {
        // Try MongoDB first
        if (await isMongoConnected()) {
            const user = await User.findById(req.userId);

            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }

            return res.json({
                success: true,
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                    phone: user.phone,
                },
            });
        }

        // Fallback to JSON
        const db = readDB();
        const user = db.users.find(u => u.id === req.userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            success: true,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                name: user.name,
                role: user.role,
                phone: user.phone,
            },
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/auth/logout
// @desc    Logout user (client-side token removal)
// @access  Private
router.post('/logout', protect, (req, res) => {
    res.json({ success: true, message: 'Logged out successfully' });
});

module.exports = router;
