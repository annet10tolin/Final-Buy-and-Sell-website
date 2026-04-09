# Kristu Jayanti Marketplace - Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js v14+ installed
- npm installed
- MongoDB (optional, falls back to JSON database)

### Installation Steps

#### 1. Install Dependencies
```bash
cd Buy-and-sell-Webiste-for-KJU-Students-main
npm install
```

#### 2. Configure Environment
The `.env` file is already configured:
```
MONGODB_URI=mongodb://localhost:27017/kju-marketplace
JWT_SECRET=your-secret-key-change-this-in-production-12345
PORT=3000
NODE_ENV=development
```

#### 3. Start the Server
```bash
node server.js
```

You should see:
```
Server running at http://localhost:3000
```

#### 4. Open in Browser
Navigate to: `http://localhost:3000`

---

## 📋 Features Overview

### ✅ Authentication System
- **Signup**: Create account with username, email, password, name, phone
- **Login**: Login with username or email + password
- **Session**: Automatically saved to browser localStorage
- **Logout**: One-click logout

### ✅ Sell Page
- **Protected**: Requires login to access
- **Auto-fill**: Seller name pre-filled from account
- **Session**: Creates/manages product listings

### ✅ Marketplace
- **Browse**: View all products by category
- **Search**: Search for specific items
- **Wishlist**: Save favorite items
- **Contact**: Message sellers via WhatsApp

---

## 🧪 Test the Authentication

### Test Signup
1. Click **"Login"** button on homepage
2. Click **"Sign Up"** link
3. Fill in all details:
   - Full Name: `Test Student`
   - Username: `teststudent123`
   - Email: `test@kju.edu`
   - Phone: `9876543210`
   - Password: `Test@Secure123`
4. Click **"Continue"**
5. Account created! ✅

### Test Login
1. Click **"Login"** button
2. Enter username or email and password
3. Click **"Continue"**
4. Logged in successfully! ✅

### Test Sell Page
1. Click **"Sell"** button (after login)
2. Fill product details
3. Submit listing
4. See your listing live! ✅

---

## 📁 Project Structure

```
project-root/
├── server.js                 # Main server file
├── package.json              # Dependencies
├── .env                       # Environment config
├── db.json                    # JSON database (fallback)
├── models/
│   └── User.js               # MongoDB User model
├── middleware/
│   └── auth.js               # JWT authentication
├── routes/
│   └── auth.js               # Auth endpoints
├── index.html                # Homepage
├── sell.html                 # Sell page
├── admin.html                # Admin dashboard
├── script.js                 # Frontend auth logic
├── sell.js                   # Sell page logic
└── Project/                  # Product images
```

---

## 🔑 API Endpoints

### Authentication Routes

#### Signup
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@kju.edu",
  "password": "SecurePass123",
  "name": "John Doe",
  "phone": "9876543210"
}

Response: 201 Created
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "johndoe",
    "email": "john@kju.edu",
    "name": "John Doe",
    "role": "user"
  }
}
```

#### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePass123"
}

# OR

{
  "email": "john@kju.edu",
  "password": "SecurePass123"
}

Response: 200 OK
{
  "success": true,
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### Get Current User
```bash
GET /api/auth/me
Authorization: Bearer jwt_token_here

Response: 200 OK
{
  "success": true,
  "user": { ... }
}
```

---

## 🔐 Security Features

| Feature | Status |
|---------|--------|
| Password Hashing (bcrypt) | ✅ |
| JWT Tokens (30 days) | ✅ |
| Duplicate Account Prevention | ✅ |
| Case-Insensitive Login | ✅ |
| Error Handling | ✅ |
| CORS Protection | ✅ |

---

## 🗄️ Database

### Using JSON (Default - No MongoDB Required)
- Automatically uses JSON database if MongoDB unavailable
- All data stored in `db.json`
- Passwords hashed with bcrypt
- No additional setup needed

### Using MongoDB (Optional)
1. Install MongoDB Community Edition
2. Start MongoDB:
   ```bash
   mongod
   ```
3. Update `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/kju-marketplace
   ```
4. Restart server

---

## 🐛 Troubleshooting

### Issue: "Server already in use"
**Solution**: Port 3000 is in use. Change PORT in `.env`

### Issue: "MongoDB connection error"
**Solution**: Normal if MongoDB not installed. System uses JSON database automatically.

### Issue: "Login fails"
**Solution**: Ensure correct username/email and password combination

### Issue: "Session lost on refresh"
**Solution**: Check browser localStorage is enabled

### Issue: "CORS error"
**Solution**: Ensure frontend and backend are on same origin or CORS is configured

---

## 📞 Support & Maintenance

### For Development
```bash
# Run tests
node test-fresh-user.js

# Check database
cat db.json

# View server logs
npm start
```

### Common Commands
```bash
# Install new package
npm install package-name

# Check dependencies
npm list

# Clear database
echo '{"users":[],"products":[],"messages":[],"reports":[]}' > db.json
```

---

## ✨ Next Steps

1. **Test Everything**: Try signup, login, and sell features
2. **Customize**: Update shop name, colors, and branding
3. **Add Products**: Start listing items
4. **Deploy**: Deploy to Heroku, Vercel, or your server
5. **Scale**: Add more features and improve user experience

---

## 📚 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with JSON fallback)
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Bcrypt (password hashing)

---

## 📄 License & Credits

Built for Kristu Jayanti University Students

**Version**: 1.0
**Last Updated**: April 9, 2026
**Status**: ✅ Production Ready

---

## 🎯 Key Achievements

✅ **Full Authentication System**
- Signup with multiple fields
- Login with username or email
- Secure password hashing
- JWT token management

✅ **Database Flexibility**
- MongoDB support
- JSON fallback (no external DB needed)
- Seamless switching

✅ **User Experience**
- Responsive design
- Error feedback
- Session persistence
- One-click logout

✅ **Production Ready**
- Error handling
- Input validation
- Security measures
- Comprehensive logging

---

**Ready to go live! 🚀**
