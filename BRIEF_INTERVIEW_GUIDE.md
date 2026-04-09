# 🎯 KJU Marketplace - Brief Interview Guide

---

## 1️⃣ PROJECT IN 30 SECONDS
**What:** College buy-and-sell marketplace for KJU students  
**Why:** Students need a platform to buy/sell used items  
**Tech:** Node.js + Express (backend), MongoDB (database), Vanilla JS (frontend)  
**Key Feature:** JWT Authentication, Product CRUD, WhatsApp contact integration  

---

## 2️⃣ QUICK TECH STACK

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | HTML, CSS, JavaScript | UI & User Interactions |
| **Backend** | Node.js, Express | API & Logic |
| **Database** | MongoDB (+ JSON fallback) | Store users, products, messages |
| **Auth** | JWT + bcryptjs | Login security |
| **Packages** | 7 npm packages | Express, Mongoose, bcryptjs, CORS, dotenv |

---

## 3️⃣ BACKEND COMPONENTS (BRIEF)

### 📁 **server.js**
- Initializes Express app
- Connects to MongoDB
- Registers routes
- Serves static files
- Falls back to JSON if MongoDB unavailable

### 🔐 **models/User.js** (Mongoose Schema)
```javascript
username → unique, lowercase, min 3 chars
email → unique, email format validation
password → hashed with bcryptjs, min 6 chars
role → 'user' or 'admin'
phone, profileImage, isVerified
```

### 🛡️ **middleware/auth.js** (JWT Protection)
- Extracts token from Authorization header
- Verifies JWT signature
- Attaches userId to request
- Returns 401 if invalid/missing

### 🗂️ **routes/auth.js** (API Endpoints)
```
POST /api/auth/signup    → Create account
POST /api/auth/login     → Verify credentials, return JWT
GET  /api/auth/me        → Get current user (protected)
POST /api/auth/logout    → Clear session
```

---

## 4️⃣ DATABASE STRUCTURE (SIMPLE)

### **Users Collection**
```
_id, username, email, password(hashed), name, phone, 
role, profileImage, isVerified, createdAt
```

### **Products Collection**
```
_id, title, price, category, sellerId(ref to User), 
description, image, createdAt, updatedAt
```

### **Messages Collection**
```
_id, productId(ref to Product), sender, text, timestamp
```

### **Reviews Collection** (Schema Ready)
```
_id, productId, buyerId, sellerId, rating, comment, createdAt
```

---

## 5️⃣ FRONTEND COMPONENTS (VISUAL)

### 🎨 **Design System (CSS Variables)**
```css
--primary-maroon: #731C38          /* KJU Brand */
--accent-green: #25D366             /* WhatsApp Green */
--bg-cream: #F8F4F1                 /* Warm Background */
```

### 📦 **Product Card**
- Image (aspect ratio 1:1.1)
- Title + Seller Name
- Price (highlighted in maroon)
- Wishlist button (top right)
- WhatsApp button (on hover)

### 🏷️ **Categories**
```
👕 Clothes | 🚲 Cycles | 🛏️ Furniture | 
🎸 Instruments | 🏠 Rooms | 💻 Tech & Gadgets
```

### 🔍 **Modal (Product Details)**
- Left: Large product image
- Right: Title, price, description, seller info
- Chat button
- Close button (X)
- Reviews section (if available)

### 🔐 **Auth Modal**
- Input fields: Name, Username, Email, Password
- Form validation (client-side)
- Toggle between Login/Signup
- Store JWT in localStorage

---

## 6️⃣ HOW IT WORKS (FLOW DIAGRAMS)

### 📝 **Sign Up Flow**
```
User fills form (name, email, password) 
    ↓
POST /api/auth/signup 
    ↓
Check email unique (MongoDB unique index) 
    ↓
Hash password (bcryptjs, 10 salt rounds) 
    ↓
Save user to DB 
    ↓
Generate JWT token (30-day expiry) 
    ↓
Return token → Store in localStorage 
    ↓
User LOGGED IN ✅
```

### 🛒 **List Product Flow**
```
User clicks "Sell" (must be logged in) 
    ↓
Fill form: title, price, category, description, image 
    ↓
POST /api/products with JWT token 
    ↓
Backend verifies token → Extract userId 
    ↓
Create product with sellerId 
    ↓
Save to MongoDB 
    ↓
Product appears immediately on homepage
```

### 💬 **Buy/Contact Flow**
```
Buyer sees product → Clicks "Contact via WhatsApp" 
    ↓
Pre-filled message: "Hi, is [product] available?" 
    ↓
Opens WhatsApp with seller's number 
    ↓
Buyer & seller negotiate outside app 
    ↓
Transaction happens (cash on campus/delivery) 
    ↓
Buyer leaves review/rating
```

---

## 7️⃣ KEY FEATURES EXPLAINED

| Feature | How It Works | Tech |
|---------|-------------|------|
| **Login/Signup** | JWT tokens + bcryptjs hashing | Express + MongoDB |
| **Product CRUD** | REST API endpoints | Express routes |
| **Category Filter** | Filter array by category | JavaScript `filter()` |
| **Search** | Search products by title | String `.includes()` |
| **Wishlist** | Save to localStorage | Browser localStorage API |
| **Seller Contact** | WhatsApp integration link | `https://wa.me/` URL |
| **Admin Panel** | Role-based access | role field in User model |
| **Product Reviews** | Schema exists, UI pending | Mongoose schema |

---

## 8️⃣ SECURITY FEATURES

✅ **Password Hashing** - bcryptjs, 10 salt rounds (never plaintext)  
✅ **JWT Tokens** - Signed with secret, cannot be forged  
✅ **Protected Routes** - Middleware checks auth before access  
✅ **CORS** - Restricts cross-origin requests  
✅ **Unique Constraints** - Email/username cannot duplicate  
✅ **Input Validation** - Server-side checks all data  
✅ **Token Expiry** - Tokens valid for 30 days only  

---

## 9️⃣ TOP INTERVIEW Q&A

### **Q: What's the tech stack?**
A: Node.js backend with Express, MongoDB database, Mongoose ORM, JWT for auth, bcryptjs for password hashing, vanilla JS frontend, and localStorage for persistence.

---

### **Q: How does authentication work?**
A: User signs up → password hashed → JWT token generated → sent to client → stored in localStorage → sent in every request header → backend verifies with secret key.

---

### **Q: Why MongoDB?**
A: Flexible JSON schema fits products perfectly. Scalable. JavaScript-friendly. Also has JSON fallback if DB unavailable.

---

### **Q: How do buyers and sellers communicate?**
A: Through WhatsApp integration. App converts seller's phone number to WhatsApp link. Buyer clicks → opens WhatsApp → sends message. Transaction happens outside app.

---

### **Q: What happens if MongoDB goes down?**
A: Fallback to JSON file (db.json). App reads/writes JSON instead of MongoDB. No functionality loss in development.

---

### **Q: How is password security ensured?**
A: bcryptjs with 10 salt rounds. Never stored in plaintext. Takes milliseconds to hash, years to brute-force.

---

### **Q: What's the database schema?**
A: 
- **Users**: username, email, password(hashed), name, phone, role
- **Products**: title, price, category, sellerId, description, image
- **Messages**: productId, sender, text, timestamp
- **Reviews**: productId, sellerId, rating, comment

---

### **Q: How would you improve this?**
A: (Pick 3-5)
- Real-time chat with WebSockets instead of WhatsApp
- Payment gateway (Razorpay/Stripe)
- Email verification on signup
- Cloud image upload (AWS S3)
- Two-factor authentication
- Admin dashboard for moderating products
- Push notifications for product views/messages

---

## 🔟 API ENDPOINTS (QUICK REFERENCE)

### Auth Routes
```
POST   /api/auth/signup              → Register
POST   /api/auth/login               → Login
POST   /api/auth/logout              → Logout
GET    /api/auth/me                  → Get current user (protected)
```

### Product Routes
```
GET    /api/products                 → Get all products
GET    /api/products/:id             → Get single product
POST   /api/products                 → Create product (protected)
PUT    /api/products/:id             → Update product (protected)
DELETE /api/products/:id             → Delete product (protected)
```

### Message Routes
```
GET    /api/messages/:productId      → Get messages for product
POST   /api/messages                 → Send message (protected)
```

---

## 1️⃣1️⃣ DEPENDENCIES (WHY EACH?)

```
express          → Web framework (routes, middleware)
mongoose         → MongoDB object mapping (schemas, validation)
bcryptjs         → Password hashing (security)
jsonwebtoken     → Create/verify JWT tokens (authentication)
cors             → Allow cross-origin requests (frontend access)
body-parser      → Parse JSON request bodies (API endpoints)
dotenv           → Load environment variables (config management)
```

---

## 1️⃣2️⃣ PROJECT STRUCTURE

```
kju-marketplace/
├── server.js             ← Main server
├── .env                  ← Config (PORT, JWT_SECRET, MONGODB_URI)
├── package.json          ← Dependencies
├── db.json               ← JSON fallback database
├── models/
│   └── User.js           ← Mongoose schema
├── routes/
│   └── auth.js           ← Authentication endpoints
├── middleware/
│   └── auth.js           ← JWT verification
├── index.html            ← Homepage
├── sell.html             ← Sell form page
├── admin.html            ← Admin dashboard
├── script.js             ← Frontend logic
├── style.css             ← All styling
└── Project/              ← Category folders with images
    ├── Clothes/
    ├── Cycles/
    ├── Furniture/ etc.
```

---

## 1️⃣3️⃣ YOUR 30-SECOND PITCH

> *"I built a student marketplace for KJU using Node.js and MongoDB. It lets students buy and sell used items across 6 categories. I implemented JWT authentication with bcryptjs password hashing for security. Features include product CRUD operations, category filtering, a wishlist system, and WhatsApp integration for seller-buyer communication. The frontend is vanilla JavaScript with responsive CSS, and the backend handles all business logic through REST APIs."*

---

## 1️⃣4️⃣ BEFORE INTERVIEW, KNOW:

- [ ] Project purpose and target users
- [ ] Complete tech stack (frontend to database)
- [ ] JWT authentication flow (step-by-step)
- [ ] How products are created/filtered
- [ ] Database schema (3 main collections)
- [ ] Why bcryptjs is used
- [ ] 5 security measures implemented
- [ ] All API endpoints
- [ ] How to run project locally
- [ ] 3 improvements you'd suggest
- [ ] MongoDB fallback mechanism

---

**Last Updated: April 2026**
**Ready for Interview! 🚀**
