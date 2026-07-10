# 🛒 ECommerce Management System

A modern Full Stack E-Commerce Management System built using **React.js**, **JSON Server**, and **Axios**. The application provides separate functionalities for **Admin** and **Users**, allowing users to browse products, manage their cart, and enabling admins to manage products efficiently.

---

## 🚀 Features

### 👤 User Features
- User Registration and Login
- Secure Authentication
- Browse Products
- View Product Details
- Add Products to Cart
- Prevent Duplicate Cart Items
- Buy Now Interface
- Responsive UI
- Logout

### 👨‍💼 Admin Features
- Admin Login
- Add New Products
- Edit Existing Products
- Delete Products
- Manage Product Listings
- Admin-only Dashboard Controls

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- React Hot Toast
- React Icons

### Backend
- JSON Server

### Tools
- Vite
- UUID
- Git & GitHub

---

## 📂 Project Structure

```
ECommerce_Management_System
│
├── ECommerce_Management_System_frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── ECommerce_Management_System_Backend
│   ├── db.json
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/ECommerce_Management_System.git
```

---

### Frontend Setup

```bash
cd ECommerce_Management_System_frontend
npm install
npm run dev
```

Runs on

```
http://localhost:5173
```

---

### Backend Setup

```bash
cd ECommerce_Management_System_Backend
npm install
npx json-server --watch db.json --port 5000
```

Runs on

```
http://localhost:5000
```

---

## 👥 User Roles

### Admin

- Add Products
- Edit Products
- Delete Products

### User

- Register
- Login
- Browse Products
- View Product Details
- Add to Cart
- Buy Products

---

## 📸 Screenshots

Add screenshots of:

- Home Page
- Login Page
- Signup Page
- Product Page
- Product Details
- Cart Page
- Admin Dashboard

---

## 📚 API Endpoints

### Users

```
GET    /users
POST   /users
```

### Products

```
GET    /products
GET    /products/:id
POST   /products
PUT    /products/:id
DELETE /products/:id
```

### Cart

```
GET    /cart
POST   /cart
DELETE /cart/:id
```

---

## ✨ Future Enhancements

- Payment Gateway Integration
- Wishlist
- Search Functionality
- Product Categories
- Order Management
- JWT Authentication
- MongoDB Database
- Node.js & Express Backend
- User Profile Management
- Order History
- Product Reviews and Ratings

---

## 💻 Author

**S Al Rayan**

- GitHub: https://github.com/salrayan
- LinkedIn: https://www.linkedin.com/in/salrayan/

---

## ⭐ If you found this project useful, please give it a Star!