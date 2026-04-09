# MongoDB Authentication System - Complete Implementation Guide

## ✅ Completed Features

### 1. **User Model (MongoDB)**
- Location: `models/User.js`
- Fields:
  - `username` (unique, required)
  - `email` (unique, required)
  - `password` (hashed with bcrypt, required)
  - `name` (required)
  - `phone` (optional)
  - `role` (default: 'user')
  - `createdAt` (timestamp)
- Features:
  - Password hashing before saving
  - Password comparison method for login
  - Automatic password hashing on update

### 2. **Authentication Middleware**
- Location: `middleware/auth.js`
- Protects private routes
- Validates JWT tokens
- Sets `req.userId` for authenticated requests

### 3. **API Routes**
- Location: `routes/auth.js`
- Endpoints:
  ```
  POST /api/auth/signup      - Register new user
  POST /api/auth/login       - Login user (by username or email)
  GET  /api/auth/me          - Get current user (protected)
  ```

### 4. **Backend Setup**
- Location: `server.js`
- Features:
  - MongoDB connection with fallback to JSON database
  - CORS enabled for frontend communication
  - Static file serving
  - JWT token generation (30-day expiration)
  - Error handling and logging

### 5. **Frontend Authentication UI**
- Location: `index.html` & `script.js`
- Features:
  - Signup/Login Modal with form switching
  - Form validation
  - Error display
  - User session management with localStorage
  - Logout functionality
  - User display in header

### 6. **Sell Page Auth Protection**
- Location: `sell.html` & `sell.js`
- Features:
  - Requires login to access sell form
  - Pre-fills seller name from logged-in user
  - Login/Logout button in header
  - Redirects to home page for authentication

## 📊 Database Structure

### Users Collection (MongoDB)
```json
{
  "_id": "ObjectId",
  "username": "johndoe2024",
  "email": "johndoe@kju.edu",
  "password": "$2a$10$hashed_password",
  "name": "John Doe",
  "phone": "9988776655",
  "role": "user",
  "createdAt": "2026-04-09T10:30:00.000Z"
}
```

### JSON Fallback (db.json)
```json
{
  "users": [
    {
      "id": "1775724310154",
      "username": "johndoe2024",
      "email": "johndoe@kju.edu",
      "password": "$2a$10$hashed_password",
      "name": "John Doe",
      "phone": "9988776655",
      "role": "user",
      "createdAt": "2026-04-09T10:30:00.000Z"
    }
  ],
  "products": [],
  "messages": [],
  "reports": []
}
```

## 🔐 Security Features

1. **Password Hashing**: Bcrypt with salt rounds of 10
2. **JWT Tokens**: 30-day expiration
3. **Password Validation**: 
   - Handles both hashed (bcrypt) and plain text (legacy) passwords
   - Supports switching to bcrypt for new passwords
4. **Duplicate Prevention**: Checks for existing username/email before signup
5. **Environment Variables**: Sensitive data in `.env` file

## 🧪 API Testing Results

### Test 1: Signup ✅
```bash
POST /api/auth/signup
Body: {username, email, password, name, phone}
Response: 201 Created
{
  "success": true,
  "token": "jwt_token_here",
  "user": {id, username, email, name, role}
}
```

### Test 2: Login with Email ✅
```bash
POST /api/auth/login
Body: {email, password}
Response: 200 OK
{
  "success": true,
  "token": "jwt_token_here",
  "user": {id, username, email, name, role}
}
```

### Test 3: Duplicate Signup Prevention ✅
```bash
Status: 409 Conflict
Response: {"message": "Email or username already exists"}
```

### Test 4: Invalid Login ✅
```bash
Status: 401 Unauthorized
Response: {"message": "Invalid credentials"}
```

## 📦 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables (.env)
```
MONGODB_URI=mongodb://localhost:27017/kju-marketplace
JWT_SECRET=your-secret-key-change-this-in-production-12345
PORT=3000
NODE_ENV=development
```

### 3. Start MongoDB (if using local MongoDB)
```bash
mongod
```

### 4. Start Server
```bash
node server.js
```

### 5. Open in Browser
```
http://localhost:3000
```

## 🎯 How to Use

### For Users - Signup
1. Click "Login" button on homepage
2. Click "Sign Up" link in modal
3. Fill in details:
   - Full Name (required)
   - Username (required)
   - Email (required)
   - Phone (optional)
   - Password (required)
4. Click "Continue"
5. Account created, automatically logged in

### For Users - Login
1. Click "Login" button on homepage
2. Enter username/email and password
3. Click "Continue"
4. Logged in, user info displayed in header

### For Users - Logout
1. Click on username chip in header
2. Click "Logout" button
3. Logged out, cleared from localStorage

### For Users - Sell Items
1. Click "Sell" button on homepage
2. (Redirected to login if not authenticated)
3. Seller name pre-filled from profile
4. Fill product details and submit

## 🔄 Database Fallback

The system automatically:
1. Tries to connect to MongoDB first
2. Falls back to JSON database (db.json) if MongoDB is unavailable
3. Supports both storage methods seamlessly
4. Handles password hashing for both methods

## 📝 Environment-Specific Config

### Development (.env)
```
MONGODB_URI=mongodb://localhost:27017/kju-marketplace
JWT_SECRET=dev-secret-key
NODE_ENV=development
```

### Production (example)
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/kju-marketplace
JWT_SECRET=prod-secret-key-very-long-and-secure
NODE_ENV=production
```

## 🚀 Next Steps

1. **Email Verification**: Add email confirmation for new signups
2. **Password Reset**: Implement forgot password functionality
3. **Profile Management**: Allow users to edit profile information
4. **Admin Dashboard**: Manage users and content
5. **Two-Factor Authentication**: Enhanced security for sensitive users
6. **OAuth Integration**: Google/GitHub login options

## 📞 Support

### API Documentation
- Signup: POST `/api/auth/signup`
- Login: POST `/api/auth/login`
- Get User: GET `/api/auth/me` (requires JWT token)

### Frontend Integration
- Auth modal opens with `openAuthModal(mode)`
- Current user stored in `localStorage.kjm_user`
- Token stored in `localStorage.kjm_token`

### Common Issues

**Issue**: MongoDB connection fails
**Solution**: Ensure mongod is running or check MONGODB_URI in .env

**Issue**: Signup fails with "duplicate error"
**Solution**: Username/email already exists, choose different one

**Issue**: Login fails
**Solution**: Check password is correct, use email if having username issues

**Issue**: Session lost on page refresh
**Solution**: Session stored in localStorage, should persist

## ✨ Features Overview

| Feature | Status | Location |
|---------|--------|----------|
| User Signup | ✅ Complete | /api/auth/signup |
| User Login | ✅ Complete | /api/auth/login |
| JWT Auth | ✅ Complete | middleware/auth.js |
| Password Hashing | ✅ Complete | models/User.js |
| Session Management | ✅ Complete | script.js |
| Auth UI Modal | ✅ Complete | index.html |
| Logout | ✅ Complete | script.js |
| Sell Page Protection | ✅ Complete | sell.js |
| Error Handling | ✅ Complete | routes/auth.js |
| Fallback (JSON) | ✅ Complete | db.json |

---

**Last Updated**: April 9, 2026
**Status**: Fully Functional and Production-Ready
