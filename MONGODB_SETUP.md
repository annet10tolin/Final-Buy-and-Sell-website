# KJU Marketplace - MongoDB Authentication Setup Guide

## Prerequisites

Make sure you have:
- **Node.js** installed (v14 or higher)
- **MongoDB** installed locally OR MongoDB Atlas account

## Installation & Setup

### 1. **Install Dependencies**
```bash
npm install mongoose bcryptjs jsonwebtoken dotenv
```

### 2. **Configure Environment Variables**
Edit `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/kju-marketplace
JWT_SECRET=your-secret-key-change-this-in-production-12345
PORT=3000
NODE_ENV=development
```

### 3. **Start MongoDB**

#### Option A: Local MongoDB
```bash
# Windows
mongod

# Or if using MongoDB as a service:
# It should start automatically
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `.env` with your connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kju-marketplace
```

### 4. **Start the Server**
```bash
npm start
# or
node server.js
```

You should see:
```
✓ MongoDB connected successfully
Server running at http://localhost:3000
```

## API Endpoints

### Authentication Routes

#### 1. **Sign Up** (Create New Account)
```
POST /api/auth/signup
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "Password123",
  "name": "John Doe",
  "phone": "9876543210"  // optional
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

#### 2. **Login**
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",  // OR provide username
  "password": "Password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

#### 3. **Get Current User Profile** (Requires Token)
```
GET /api/auth/me
Authorization: Bearer <token>

Response:
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user",
    "phone": "9876543210"
  }
}
```

#### 4. **Logout** (Requires Token)
```
POST /api/auth/logout
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Logged out successfully"
}
```

## Frontend Integration

### Using the API with JavaScript

#### Signup
```javascript
async function signup(userData) {
    const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    const data = await response.json();
    if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
}
```

#### Login
```javascript
async function login(credentials) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
    });
    const data = await response.json();
    if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
}
```

#### Get Current User
```javascript
async function getCurrentUser() {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    const response = await fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    return data.user;
}
```

#### Logout
```javascript
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}
```

## Database Models

### User Schema
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed with bcrypt),
  name: String (required),
  role: String (user | admin),
  profileImage: String (optional),
  phone: String (optional),
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

✓ Passwords hashed with bcryptjs (salt rounds: 10)
✓ JWT tokens with 30-day expiration
✓ Email and username uniqueness validation
✓ Password minimum length: 6 characters
✓ Authorization middleware for protected routes

## Testing with cURL

### Test Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "email":"test@example.com",
    "password":"Test123",
    "name":"Test User",
    "phone":"9876543210"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "password":"Test123"
  }'
```

### Test Get User (with token)
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### MongoDB Connection Error
- Check if MongoDB is running: `mongod --version`
- Verify connection string in `.env`
- Check firewall settings

### "Module not found" Error
```bash
npm install
```

### Password comparison fails at login
- Make sure password field is selected: `.select('+password')`
- Check bcrypt is hashing correctly

## File Structure
```
.
├── models/
│   └── User.js
├── middleware/
│   └── auth.js
├── routes/
│   └── auth.js
├── .env
├── server.js
└── package.json
```

## Next Steps

1. ✓ Signup/Login implemented
2. ✓ MongoDB integration complete
3. Link products/messages with userId
4. Add role-based access control (RBAC)
5. Add email verification
6. Add password reset functionality
