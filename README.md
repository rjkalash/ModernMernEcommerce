# 🛍️ Modern MERN E-Commerce

A modern, full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, TypeScript) featuring a beautiful UI, comprehensive admin panel, and complete shopping experience.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-20-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)

## ✨ Features

### 🛒 Customer Features
- **Modern Product Catalog** - Browse products with beautiful card layouts
- **Advanced Search & Filters** - Find products by category, price, rating
- **Product Details** - Detailed product pages with image galleries
- **Shopping Cart** - Add, remove, and update quantities
- **Wishlist** - Save favorite products for later
- **Buy Now** - Quick checkout option bypassing cart
- **User Authentication** - Secure login/register with JWT
- **Order Management** - Track order history and status
- **PDF Receipts** - Download professional order receipts
- **Share Products** - Share products via Web Share API
- **Responsive Design** - Works on all devices

### 👨‍💼 Admin Features
- **Dashboard** - Overview of sales, orders, products, users
- **Product Management** - Create, edit, delete products
- **Order Management** - View and manage all orders
- **User Management** - Manage customer accounts
- **Analytics** - Sales statistics and insights

### 🎨 Design Features
- **Modern UI** - Gradient backgrounds, glassmorphism effects
- **Micro-animations** - Smooth transitions and hover effects
- **Dark Mode Ready** - Premium color schemes
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Beautiful, consistent icons

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **jsPDF** - PDF generation

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email service

## 📦 Installation

### Prerequisites
- Node.js 20.x or higher
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Clone Repository
```bash
git clone https://github.com/rjkalash/ModernMernEcommerce.git
cd ModernMernEcommerce
```

### Install Dependencies
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

### Environment Variables

Create `.env` file in the `server` directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

### Run Application

```bash
# From root directory - runs both client and server
npm run dev

# Or run separately:
# Client (from client directory)
npm run dev

# Server (from server directory)
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

## 📁 Project Structure

```
mern-ecommerce/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── slices/        # Redux slices
│   │   ├── store.ts       # Redux store
│   │   └── main.tsx       # Entry point
│   └── package.json
├── server/                # Express backend
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── config/        # Configuration
│   │   └── server.ts      # Entry point
│   └── package.json
└── package.json           # Root package.json
```

## 🎯 Key Features Implementation

### Buy Now Feature
Direct checkout bypassing cart for faster purchases.

### PDF Receipt Generation
Professional PDF receipts using jsPDF library.

### Share Functionality
Web Share API integration with clipboard fallback.

### Order Confirmation
Beautiful confirmation page with confetti animation.

### Responsive Design
Mobile-first approach with Tailwind CSS.

## 🔐 Authentication

- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes for admin and user areas
- Password reset via email

## 📱 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/myorders` - Get user orders
- `GET /api/orders` - Get all orders (Admin)

### Users
- `POST /api/users/register` - Register user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile

## 🎨 Design System

### Colors
- **Primary**: Purple (#9333ea)
- **Secondary**: Pink (#ec4899)
- **Accent**: Blue (#3b82f6)
- **Success**: Green (#10b981)

### Typography
- **Font Family**: Outfit (Google Fonts)
- **Headings**: Bold, gradient text
- **Body**: Regular weight

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy dist folder
```

### Backend (Heroku/Railway)
```bash
cd server
npm run build
# Deploy with environment variables
```

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Raj Kalash Tiwari**
- GitHub: [@rjkalash](https://github.com/rjkalash)

## 🙏 Acknowledgments

- React Team for React 18
- Tailwind Labs for Tailwind CSS
- MongoDB Team for MongoDB Atlas
- All open-source contributors

## 📞 Support

For support, email support@mernluxe.com or create an issue in the repository.

---

Made with ❤️ using MERN Stack
