# ✅ MongoDB Authentication Implementation - Complete Setup

## 📋 What Was Implemented

### 1. **Database Setup**
- ✅ MongoDB connection with Mongoose
- ✅ User model with validation and encryption
- ✅ Environment configuration (.env file)

### 2. **Authentication System**
- ✅ User signup with validation
- ✅ User login with JWT tokens
- ✅ Password hashing with bcryptjs (salted)
- ✅ Token verification middleware
- ✅ Get current user profile
- ✅ Logout functionality

### 3. **Security Features**
- ✅ Passwords hashed with bcrypt (10 salt rounds)
- ✅ JWT tokens with 30-day expiration
- ✅ Email and username uniqueness validation
- ✅ Input validation on all fields
- ✅ Protected routes with authentication middleware

## 📁 Project Files Created/Modified

### New Files Created:
```
models/
├── User.js                 # MongoDB User model with password hashing
middleware/
├── auth.js                 # JWT verification middleware
routes/
├── auth.js                 # All auth endpoints
.env                        # Environment configuration
auth-test.html              # Interactive testing interface
MONGODB_SETUP.md            # Setup and API documentation
```

### Files Modified:
```
server.js                   # Added MongoDB integration and new routes
package.json                # (dependencies already installed)
```

## 🚀 Quick Start

### Step 1: Start MongoDB
**Option A - Local MongoDB:**
```bash
mongod
```

**Option B - MongoDB Atlas (Cloud):**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kju-marketplace
```

### Step 2: Start the Server
```bash
node server.js
```

Expected output:
```
✓ MongoDB connected successfully
Server running at http://localhost:3000
```

### Step 3: Test the API
Open in browser: `http://localhost:3000/auth-test.html`

## 🧪 API Endpoints Reference

### Authentication Endpoints

#### 1. Signup
```
POST /api/auth/signup
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "Password123",
  "name": "John Doe",
  "phone": "9876543210"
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

#### 2. Login
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "johndoe",        // OR use email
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

#### 3. Get Current User (Protected)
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

#### 4. Logout (Protected)
```
POST /api/auth/logout
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Logged out successfully"
}
```

## 💻 Frontend Integration Examples

### JavaScript/Fetch API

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

// Usage
signup({
    username: 'johndoe',
    email: 'john@example.com',
    password: 'Password123',
    name: 'John Doe',
    phone: '9876543210'
});
```

#### Login
```javascript
async function login(username, password) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
    const data = await response.json();
    if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
}

// Usage
login('johndoe', 'Password123');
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

// Usage
const user = await getCurrentUser();
```

#### Logout
```javascript
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}

// Usage
logout();
```

#### Protected API Calls
```javascript
async function fetchWithAuth(url, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(url, {
        ...options,
        headers
    });
    
    return response.json();
}

// Usage: Get current user
const user = await fetchWithAuth('/api/auth/me');

// Usage: Create product
const product = await fetchWithAuth('/api/products', {
    method: 'POST',
    body: JSON.stringify({
        title: 'My Item',
        price: 5000,
        category: 'electronics'
    })
});
```

## 🏗️ Project Structure
```
Buy-and-sell-Website/
├── models/
│   └── User.js                    # User model with password hashing
├── middleware/
│   └── auth.js                    # JWT verification
├── routes/
│   └── auth.js                    # Auth endpoints
├── .env                           # Environment config
├── server.js                      # Main server file
├── auth-test.html                 # Testing interface
├── MONGODB_SETUP.md               # Setup guide
└── index.html                     # Main website
```

## 🔒 Security Implementation Details

### Password Security
```javascript
// Passwords are hashed before saving
const salt = await bcrypt.genSalt(10);
this.password = await bcrypt.hash(this.password, salt);

// Compared during login
const isMatch = await bcrypt.compare(enteredPassword, hashedPassword);
```

### Token Security
```javascript
// JWT tokens created with 30-day expiration
const token = jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
});

// Tokens must be included in Authorization header
Authorization: Bearer <token>
```

## 📊 MongoDB User Schema

```javascript
{
  _id: ObjectId,
  username: String,              // unique, required
  email: String,                 // unique, required
  password: String,              // hashed with bcrypt
  name: String,                  // required
  role: String,                  // 'user' or 'admin'
  profileImage: String,          // optional
  phone: String,                 // optional
  isVerified: Boolean,           // default: false
  createdAt: Date,               // auto-generated
  updatedAt: Date                // auto-generated
}
```

## ✨ Key Features

✅ **Validation**
- Email format validation
- Password minimum length (6 characters)
- Username minimum length (3 characters)
- Required fields check

✅ **Security**
- Passwords never stored in plain text
- JWT tokens for stateless authentication
- CORS enabled for cross-origin requests
- Environment variables for sensitive data

✅ **Error Handling**
- Clear error messages
- Proper HTTP status codes
- Try-catch blocks for database errors

✅ **Compatibility**
- Works with or without MongoDB
- JSON file fallback for products/messages
- Backward compatible with existing code

## 🧬 Environment Variables (.env)

```env
MONGODB_URI=mongodb://localhost:27017/kju-marketplace
JWT_SECRET=your-secret-key-change-this-in-production
PORT=3000
NODE_ENV=development
```

⚠️ **Important**: Change `JWT_SECRET` in production!

## 🐛 Troubleshooting

### MongoDB Connection Error
```
✗ MongoDB connection error: connect ECONNREFUSED
```
**Solution**: Make sure MongoDB is running (`mongod`)

### Token Invalid Error
```
Token is not valid
```
**Solution**: Check that token is being sent in header:
```
Authorization: Bearer <valid-token>
```

### Username Already Exists
```
409 Conflict: Email or username already exists
```
**Solution**: Use a different username/email for signup

### Password Compare Fails
**Solution**: Make sure to select password field:
```javascript
const user = await User.findOne({ email }).select('+password');
```

## 📈 Next Steps (Optional Enhancements)

1. **Email Verification**
   - Send verification email on signup
   - Mark `isVerified` after email confirmation

2. **Password Reset**
   - Create password reset endpoint
   - Send reset link to email

3. **User Profile Updates**
   - Allow users to update profile info
   - Add profile picture upload

4. **Role-Based Access Control (RBAC)**
   - Create admin-only endpoints
   - Protect routes based on role

5. **Product Ownership**
   - Link products to user ID
   - Allow users to manage their listings

6. **Rate Limiting**
   - Limit signup requests per IP
   - Prevent brute force attacks

## 📞 Support

For issues or questions:
1. Check MONGODB_SETUP.md for detailed documentation
2. Test using auth-test.html interface
3. Check server logs for error messages
4. Verify MongoDB is running

---

**Status**: ✅ Fully Implemented and Ready to Use
**Last Updated**: April 2026
