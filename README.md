# MERN Ecommerce Backend

Backend API for MERN Ecommerce application built using Node.js, Express.js, and MongoDB.

---

# Features

- JWT Authentication
- Role Based Authorization
- Product CRUD APIs
- Orders Management
- Razorpay Integration
- MongoDB Database
- Middleware Authentication
- Reusable Service Architecture

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Razorpay

---

# Folder Structure

```bash
backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── .env
└── server.js
```

---

# Installation

## Clone Repository

```bash
git clone YOUR_BACKEND_GITHUB_URL
```

---

# Install Dependencies

```bash
npm install
```

---

# Run Server

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:3000
```

---

# Environment Variables

Create `.env` file.

```env
PORT=3000

MONGO_URI=YOUR_MONGODB_URL

JWT_SECRET=YOUR_SECRET_KEY

RAZORPAY_KEY_ID=YOUR_KEY

RAZORPAY_KEY_SECRET=YOUR_SECRET

FRONTEND_URL=http://localhost:5173
```

---

# API Endpoints

## Auth

```bash
POST /api/auth/signup
POST /api/auth/login
```

---

## Products

```bash
POST /api/product/getProducts
POST /api/product/getProduct/:id
POST /api/product/createProduct
PUT /api/product/updateProduct
POST /api/product/deleteProduct/
```

---

## Orders

```bash
POST /api/order/createOrder
POST /api/order/getOrders
POST /api/order/completeOrder
```

---

# Authentication

- JWT Middleware
- Admin Authorization
- Protected APIs

---

# Payment

- Razorpay Test Payment
- Payment Verification
- Order Completion

---

# Deployment

Backend deployed using:

- Render

Database:

- MongoDB Atlas
