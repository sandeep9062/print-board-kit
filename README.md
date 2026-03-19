# SignKit - Digital Signage Management Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black.svg)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.3-blue.svg)](https://reactjs.org/)
[![Express](https://img.shields.io/badge/Express-5.2.1-green.svg)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-blue.svg)](https://www.postgresql.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-blue.svg)](https://www.typescriptlang.org/)

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Features](#features)
- [API Routes](#api-routes)
- [Database Schema](#database-schema)
- [Technologies](#technologies)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**SignKit** is a comprehensive digital signage management platform that enables businesses to order custom signage kits with multiple material options, add-ons, and order bumps. The platform consists of three main applications:

1. **Customer Portal** (`/frontend/`) - Customer-facing e-commerce interface
2. **Admin Dashboard** (`/dashboard/`) - Administrative management interface
3. **Backend API** (`/backend/`) - RESTful API server

### Key Highlights

- 🛒 Full e-commerce functionality with shopping cart
- 💳 Secure payment processing via Razorpay
- 📊 Real-time analytics and reporting
- 🎨 Multiple material options (Sticker, Standard, Premium)
- 📦 Inventory management system
- 🔐 User authentication with Better Auth
- 📱 Responsive design with Tailwind CSS

---

## 📁 Project Structure

```
signkit/
├── frontend/                    # Customer-facing Next.js application
│   ├── app/                    # Next.js App Router
│   │   ├── auth/              # Authentication pages
│   │   ├── features/          # Feature pages
│   │   ├── my-orders/         # Order history
│   │   ├── settings/          # User settings
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── AddOnsSection.tsx  # Add-ons selection
│   │   ├── AuthForm.tsx       # Authentication form
│   │   ├── CheckoutSection.tsx # Checkout interface
│   │   ├── Footer.tsx         # Footer component
│   │   ├── Header.tsx         # Header component
│   │   ├── HeroSection.tsx    # Hero section
│   │   ├── KitSelector.tsx    # Kit selection
│   │   ├── PaymentButton.tsx  # Razorpay integration
│   │   ├── Profile.tsx        # User profile
│   │   └── ui/                # UI components
│   ├── hooks/                 # Custom React hooks
│   │   ├── useSignageStore.ts # Main state management
│   │   ├── use-mobile.tsx     # Mobile detection
│   │   └── use-toast.ts       # Toast notifications
│   ├── lib/                   # Utility functions
│   │   ├── auth-client.js     # Auth client
│   │   └── utils.ts           # Helper utilities
│   └── public/                # Static assets
│
├── dashboard/                   # Admin dashboard Next.js application
│   ├── app/                    # Next.js App Router
│   │   ├── add-on-inventory/  # Add-on management
│   │   ├── analytics/         # Analytics dashboard
│   │   ├── features/          # Redux features
│   │   ├── kit-management/    # Kit management
│   │   ├── orders/            # Order management
│   │   ├── settings/          # Admin settings
│   │   ├── types/             # TypeScript types
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Dashboard home
│   ├── components/            # React components
│   │   ├── kits/              # Kit components
│   │   ├── layout/            # Layout components
│   │   ├── orders/            # Order components
│   │   └── ui/                # UI components
│   ├── hooks/                 # Custom hooks
│   └── lib/                   # Utility functions
│
├── backend/                     # Express.js API server
│   ├── config/                # Configuration files
│   │   ├── auth.js            # Better Auth configuration
│   │   └── db.js              # Database connection
│   ├── controllers/           # Route controllers
│   │   ├── addonController.js
│   │   ├── analyticsController.js
│   │   ├── categoryController.js
│   │   └── orderController.js
│   ├── middleware/            # Express middleware
│   │   ├── errorHandler.js    # Error handling
│   │   └── upload.js          # File upload (Multer)
│   ├── routes/                # API routes
│   │   ├── addonRoutes.js
│   │   ├── analyticsRoutes.js
│   │   ├── authRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── payment.js
│   │   └── userRoutes.js
│   ├── utils/                 # Utility functions
│   │   ├── auth-schema.js     # Auth database schema
│   │   └── razorpay.js        # Razorpay utilities
│   ├── public/uploads/        # Uploaded files
│   ├── app.js                 # Main application entry
│   ├── schema.sql             # Database schema
│   └── package.json
│
├── SIGNKIT_DOCUMENTATION.txt    # Detailed documentation
└── README.md                    # This file
```

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
├─────────────────────────┬───────────────────────────────────┤
│   Customer Portal       │       Admin Dashboard             │
│   (Next.js :3000)       │       (Next.js :3001)             │
│                         │                                   │
│  • Hero Section         │  • Order Management               │
│  • Kit Selector         │  • Analytics Dashboard            │
│  • Add-ons Selection    │  • Inventory Management           │
│  • Checkout Flow        │  • Product Management             │
│  • User Authentication  │  • User Management                │
└───────────┬─────────────┴──────────────┬────────────────────┘
            │                            │
            │    HTTP/REST API           │
            │    (CORS Enabled)          │
            └────────────┬───────────────┘
                         │
┌────────────────────────┴────────────────────────────────────┐
│                      API LAYER                               │
│                  Express.js Server (:5000)                   │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Auth       │  │   Orders     │  │  Categories  │      │
│  │   Routes     │  │   Routes     │  │   Routes     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Add-ons    │  │  Analytics   │  │   Payment    │      │
│  │   Routes     │  │   Routes     │  │   Routes     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  Middleware: CORS, JSON Parser, Error Handler, File Upload  │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────┴────────────────────────────────────┐
│                     DATA LAYER                               │
├─────────────────────────┬───────────────────────────────────┤
│    PostgreSQL Database  │      External Services            │
│                         │                                   │
│  • users                │  • Razorpay (Payments)            │
│  • categories           │  • Cloudinary (File Storage)      │
│  • category_signs       │  • Better Auth (Authentication)   │
│  • addons               │                                   │
│  • orders               │                                   │
│  • payments             │                                   │
│  • sessions             │                                   │
│  • accounts             │                                   │
│  • verification         │                                   │
└─────────────────────────┴───────────────────────────────────┘
```

### Data Flow

1. **Customer Journey**:
   ```
   Browse Kits → Select Material → Customize Signs → Add Add-ons → 
   Review Cart → Enter Details → Payment (Razorpay) → Order Confirmation
   ```

2. **Admin Workflow**:
   ```
   View Orders → Update Status → Manage Inventory → View Analytics → 
   Manage Products → Handle Customer Issues
   ```

3. **Authentication Flow**:
   ```
   User Registration → Email Verification → Login → JWT Token → 
   Session Management → Protected Routes
   ```

---

## ✨ Features

### Customer Portal Features

#### 🛍️ Product Selection
- **Category-based Kit Selection**: Choose from Restaurant, Retail, Office, Medical kits
- **Material Options**: 
  - **Sticker**: Flexible and friendly (Base price)
  - **Standard**: Durable and affordable (1.4x multiplier)
  - **Premium**: High-quality with enhanced durability (1.7x multiplier)
- **Custom Sign Text**: Select and customize individual signs within each kit
- **Real-time Price Calculation**: Dynamic pricing based on selections

#### 🛒 Shopping Experience
- **Interactive Shopping Cart**: Add, remove, and update quantities
- **Add-ons Selection**: Universal add-ons (mounting strips, anchors, etc.)
- **Order Bumps**: Upsell items at checkout
- **Stock Status Tracking**: Real-time inventory visibility

#### 💳 Payment & Checkout
- **Secure Payment Processing**: Razorpay integration
- **Multiple Payment Methods**: Cards, UPI, Net Banking, Wallets
- **Order Confirmation**: Email and on-screen confirmation
- **Payment Status Tracking**: Real-time payment updates

#### 👤 User Management
- **User Registration**: Email/password signup
- **Secure Login**: JWT-based authentication
- **Profile Management**: Update personal information
- **Order History**: View past orders and status
- **Password Management**: Change password functionality

### Admin Dashboard Features

#### 📊 Analytics Dashboard
- **Revenue Metrics**: Total revenue, daily revenue
- **Order Statistics**: Orders today, total orders
- **Customer Insights**: Total customers, new registrations
- **Performance Charts**: Visual data representation with Recharts

#### 📦 Order Management
- **Order List**: Filterable order table
- **Order Details**: Complete order information
- **Status Updates**: 
  - Pending
  - In-Progress
  - Shipped
  - Delivered
- **Customer Information**: Contact and shipping details

#### 🗂️ Inventory Management
- **Add-on Stock Tracking**: Monitor stock levels
- **Stock Status Indicators**: 
  - In Stock
  - Medium
  - Low Stock
- **Inventory Updates**: Adjust stock quantities
- **Low Stock Alerts**: Visual indicators for reorder

#### 🎨 Product Management
- **Kit Category Management**: Create and edit categories
- **Sign Text Management**: Add/remove signs per category
- **Price Configuration**: Set prices for different materials
- **Media Upload**: Upload images and videos (Cloudinary)

#### ⚙️ Settings
- **Account Settings**: Admin profile management
- **System Configuration**: Application settings
- **User Management**: Manage admin users

---

## 🔌 API Routes

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/signup` | Register new user | Public |
| `POST` | `/signin` | User login | Public |
| `POST` | `/signout` | User logout | Authenticated |
| `POST` | `/change-password` | Change password | Authenticated |
| `POST` | `/upload-profile-picture` | Upload profile image | Authenticated |
| `GET` | `/session` | Get current session | Authenticated |

### Order Routes (`/api/orders`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/` | Get all orders | Admin |
| `GET` | `/:id` | Get order by ID | Admin |
| `POST` | `/create` | Create new order | Public |
| `POST` | `/verify` | Verify payment | Public |
| `PUT` | `/:id` | Update order | Admin |
| `DELETE` | `/:id` | Delete order | Admin |

### Category Routes (`/api/categories`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/` | Get all categories | Public |
| `GET` | `/:id` | Get category by ID | Public |
| `POST` | `/` | Create category | Admin |
| `PUT` | `/:id` | Update category | Admin |
| `DELETE` | `/:id` | Delete category | Admin |
| `POST` | `/signs` | Add sign to category | Admin |
| `PUT` | `/:id/signs` | Update category signs | Admin |
| `DELETE` | `/signs/:signId` | Delete sign | Admin |
| `POST` | `/upload` | Upload media files | Admin |

### Add-on Routes (`/api/addons`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/` | Get all add-ons | Public |
| `GET` | `/order-bumps` | Get order bumps | Public |
| `GET` | `/:id` | Get add-on by ID | Public |
| `POST` | `/` | Create add-on | Admin |
| `PUT` | `/:id` | Update add-on | Admin |
| `DELETE` | `/:id` | Delete add-on | Admin |
| `POST` | `/upload` | Upload media files | Admin |

### Analytics Routes (`/api/analytics`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/` | Get analytics data | Admin |
| `GET` | `/dashboard-stats` | Get dashboard statistics | Admin |

### Payment Routes (`/api`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/create-order` | Create Razorpay order | Public |
| `POST` | `/verify` | Verify payment signature | Public |

### Protected Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/protected` | Test protected route | Authenticated |

---

## 🗄️ Database Schema

### Tables Overview

#### 1. `users` - User accounts
```sql
CREATE TABLE "user" (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    image TEXT,
    phone TEXT,
    address TEXT,
    city TEXT,
    pincode TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

#### 2. `categories` - Signage kit categories
```sql
CREATE TABLE categories (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(255),
    icon VARCHAR(100),
    description TEXT,
    media JSONB DEFAULT '[]'::jsonb,
    stickerkit_price DECIMAL(10, 2) DEFAULT 1400.16,
    standardkit_price DECIMAL(10, 2) DEFAULT 1680.19,
    premiumkit_price DECIMAL(10, 2) DEFAULT 1932.22,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. `category_signs` - Individual signs within categories
```sql
CREATE TABLE category_signs (
    id SERIAL PRIMARY KEY,
    category_id VARCHAR(100) REFERENCES categories(id) ON DELETE CASCADE,
    sign_text TEXT NOT NULL,
    stickerkit_price DECIMAL(10, 2) DEFAULT 50.16,
    standardkit_price DECIMAL(10, 2) DEFAULT 60.19,
    premiumkit_price DECIMAL(10, 2) DEFAULT 69.22,
    media JSONB DEFAULT '[]'::jsonb,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### 4. `addons` - Additional products and order bumps
```sql
CREATE TABLE addons (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    type VARCHAR(50) NOT NULL CHECK (type IN ('universal', 'bump')),
    stockStatus VARCHAR(20) DEFAULT 'in_stock' CHECK (stockStatus IN ('in_stock', 'medium', 'low_stock')),
    isActive BOOLEAN DEFAULT TRUE,
    media JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### 5. `orders` - Customer orders
```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    pincode VARCHAR(10),
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled', 'refunded')),
    order_status VARCHAR(50) DEFAULT 'Pending' CHECK (order_status IN ('Pending', 'In-Progress', 'Shipped', 'Delivered')),
    order_data JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### 6. `payments` - Payment transactions
```sql
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    razorpay_order_id VARCHAR(255),
    razorpay_payment_id VARCHAR(255),
    razorpay_signature VARCHAR(500),
    amount DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'initiated' CHECK (payment_status IN ('initiated', 'success', 'failed', 'cancelled')),
    payment_method VARCHAR(50) DEFAULT 'razorpay',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### 7. `session` - Authentication sessions
```sql
CREATE TABLE session (
    id TEXT PRIMARY KEY,
    expires_at TIMESTAMP NOT NULL,
    token TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);
```

#### 8. `account` - OAuth accounts
```sql
CREATE TABLE account (
    id TEXT PRIMARY KEY,
    account_id TEXT NOT NULL,
    provider_id TEXT NOT NULL,
    user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    access_token TEXT,
    refresh_token TEXT,
    id_token TEXT,
    access_token_expires_at TIMESTAMP,
    refresh_token_expires_at TIMESTAMP,
    scope TEXT,
    password TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

#### 9. `verification` - Email verification
```sql
CREATE TABLE verification (
    id TEXT PRIMARY KEY,
    identifier TEXT NOT NULL,
    value TEXT NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────────┐       ┌─────────────┐
│   users     │       │    orders       │       │  payments   │
├─────────────┤       ├─────────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ customer_email  │◄──────│ order_id(FK)│
│ name        │       │ id (PK)         │       │ id (PK)     │
│ email       │       │ total_amount    │       │ amount      │
│ phone       │       │ status          │       │ status      │
│ address     │       │ order_data      │       │ razorpay_*  │
└─────────────┘       └─────────────────┘       └─────────────┘
       │
       ▼
┌─────────────┐       ┌─────────────────┐       ┌─────────────┐
│  session    │       │   categories    │       │category_signs│
├─────────────┤       ├─────────────────┤       ├─────────────┤
│ id (PK)     │       │ id (PK)         │◄──────│category_id  │
│ user_id(FK) │       │ name            │       │ id (PK)     │
│ token       │       │ industry        │       │ sign_text   │
│ expires_at  │       │ *_price         │       │ *_price     │
└─────────────┘       └─────────────────┘       └─────────────┘
                             │
                             ▼
                      ┌─────────────┐
                      │   addons    │
                      ├─────────────┤
                      │ id (PK)     │
                      │ name        │
                      │ price       │
                      │ stock       │
                      │ type        │
                      └─────────────┘
```

---

## 💻 Technologies

### Frontend Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.1 | React framework with App Router |
| React | 19.2.3 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first CSS |
| Radix UI | Latest | Accessible UI primitives |
| Redux Toolkit | 2.x | State management |
| React Hook Form | 7.x | Form handling |
| Zod | 4.x | Schema validation |
| Framer Motion | 12.x | Animations |
| Recharts | 3.x | Charts and graphs |
| Lucide React | Latest | Icons |
| Sonner | 2.x | Toast notifications |
| Axios | 1.x | HTTP client |
| Better Auth | 1.4.x | Authentication |

### Backend Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18+ | Runtime environment |
| Express | 5.2.1 | Web framework |
| PostgreSQL | Latest | Database |
| Drizzle ORM | 0.45.x | Database ORM |
| Better Auth | 1.4.x | Authentication |
| Razorpay | 2.9.x | Payment gateway |
| Multer | 2.x | File upload handling |
| Cloudinary | 2.8.x | Cloud file storage |
| bcryptjs | 3.x | Password hashing |
| Morgan | 1.x | HTTP logging |
| CORS | 2.x | Cross-origin resource sharing |
| dotenv | 17.x | Environment variables |

### Development Tools

| Tool | Purpose |
|------|---------|
| ESLint | Code linting |
| Prettier | Code formatting |
| Nodemon | Auto-restart server |
| Git | Version control |
| VS Code | IDE |

---

## 🚀 Installation

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **PostgreSQL**: v14.0 or higher
- **Git**: Latest version

### Step 1: Clone the Repository

```bash
git clone https://gitlab.com/digiboffins/signkit.git
cd signkit
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
# (See Configuration section below)

# Run database migrations
node text-db.js

# Start development server
npm run dev
```

The backend server will start on `http://localhost:5000`

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:3000`

### Step 4: Dashboard Setup

```bash
# Navigate to dashboard directory (in a new terminal)
cd dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The dashboard will start on `http://localhost:3001`

---

## ⚙️ Configuration

### Backend Environment Variables (`.env`)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=signkit

# Razorpay Configuration
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Better Auth Configuration
BETTER_AUTH_SECRET=your_secret_key_here
BETTER_AUTH_URL=http://localhost:5000

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Frontend Environment Variables (`.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

### Dashboard Environment Variables (`.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## 📖 Usage

### Customer Portal (http://localhost:3000)

1. **Browse Products**
   - View available signage kits by category
   - Select material type (Sticker, Standard, Premium)
   - Customize sign quantities

2. **Add to Cart**
   - Add selected kit to cart
   - Include add-ons (mounting strips, anchors, etc.)
   - Select order bumps at checkout

3. **Checkout**
   - Enter shipping details
   - Review order summary
   - Complete payment via Razorpay

4. **Track Orders**
   - View order history
   - Check order status
   - Manage profile settings

### Admin Dashboard (http://localhost:3001)

1. **Dashboard Overview**
   - View key metrics (revenue, orders, customers)
   - Monitor recent activity
   - Quick access to main features

2. **Order Management**
   - View all orders
   - Update order status
   - Filter and search orders
   - View order details

3. **Kit Management**
   - Create/edit categories
   - Add/remove signs
   - Configure pricing
   - Upload media

4. **Add-on Inventory**
   - Manage add-on products
   - Track stock levels
   - Update pricing
   - Monitor stock status

5. **Analytics**
   - View sales reports
   - Analyze performance metrics
   - Generate insights

---

## 🌐 Deployment

### Production Build

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm start
```

#### Dashboard
```bash
cd dashboard
npm run build
npm start
```

### Docker Deployment (Optional)

```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Cloud Deployment Options

- **Frontend/Dashboard**: Vercel, Netlify, AWS Amplify
- **Backend**: Heroku, AWS EC2, DigitalOcean, Railway
- **Database**: AWS RDS, DigitalOcean Managed Databases, Supabase
- **File Storage**: Cloudinary (already integrated)
- **Payments**: Razorpay (already integrated)

---

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ CORS configuration
- ✅ Input validation with Zod
- ✅ SQL injection prevention (Drizzle ORM)
- ✅ XSS protection
- ✅ Secure file upload handling
- ✅ Session management
- ✅ Environment variable protection

---

## 🧪 Testing

### Run Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Dashboard tests
cd dashboard
npm test
```

---

## 📈 Performance Optimizations

- ✅ Next.js built-in optimizations (SSR, SSG)
- ✅ Image optimization with Cloudinary
- ✅ Redux state management
- ✅ Lazy loading components
- ✅ Database indexing
- ✅ API response caching
- ✅ Code splitting
- ✅ Tree shaking

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow ESLint and Prettier configurations
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Follow TypeScript best practices

---

## 📝 License

This project is proprietary software. All rights reserved.

---

## 👥 Authors

**DigiBoffins Development Team**

- Project Lead: [Name]
- Frontend Developer: [Name]
- Backend Developer: [Name]
- UI/UX Designer: [Name]

---

## 📞 Support

For support and inquiries:

- **Email**: support@signkit.com
- **Documentation**: [Project Wiki](https://gitlab.com/digiboffins/signkit/-/wikis)
- **Issues**: [GitLab Issues](https://gitlab.com/digiboffins/signkit/-/issues)

---

## 🗺️ Roadmap

### Version 1.1 (Planned)
- [ ] Mobile application (React Native)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Email notifications

### Version 1.2 (Planned)
- [ ] Customer support chat
- [ ] Advanced inventory management
- [ ] Marketing automation
- [ ] API rate limiting

### Version 2.0 (Future)
- [ ] AI-powered recommendations
- [ ] Advanced customization options
- [ ] Multi-vendor support
- [ ] White-label solutions

---

## 📊 Project Status

**Current Version**: 1.0.0  
**Status**: Production Ready  
**Last Updated**: March 2026

---

<div align="center">

**Built with ❤️ by DigiBoffins**

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

</div>