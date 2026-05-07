# MeterFlow - API Analytics & Management Platform

A comprehensive API analytics and management platform built with Next.js, React, TypeScript, and Node.js with MongoDB.

## 🚀 Features

### **Core Functionality**
- **📊 Real-time Analytics** - Track API usage, requests, latency, and performance
- **🔑 API Key Management** - Create, manage, and monitor API keys
- **👥 User Authentication** - Secure JWT-based authentication system
- **📈 Advanced Dashboard** - Interactive charts and metrics visualization
- **🔔 Real-time Notifications** - Instant alerts for API events
- **🎨 Dark/Light Theme** - Beautiful UI with theme switching
- **📤 Data Export** - Export analytics data as CSV
- **🚦 Rate Limiting** - Configurable rate limits per API key
- **🛡️ Security** - API key middleware and request validation

### **User Features**
- **Dashboard Overview** - Real-time metrics and KPIs
- **Analytics Dashboard** - Detailed usage analytics and charts
- **API Keys Management** - Create, delete, and monitor API keys
- **Gateway Tester** - Test API endpoints with real-time feedback
- **Notification System** - In-app notifications for all activities
- **Theme Toggle** - Switch between dark and light modes
- **Data Export** - Download analytics data as CSV files

### **Admin Features**
- **Admin Dashboard** - System-wide analytics and management
- **User Management** - View and manage all users
- **API Monitoring** - Track system-wide API usage
- **Billing Management** - Monitor subscription and usage

## 🏗️ Architecture

### **Frontend (Next.js + React + TypeScript)**

API-FRONTEND/
├── app/
│   ├── dashboard/
│   │   ├── page.tsx              # Main dashboard with real data
│   │   ├── layout.tsx             # Dashboard layout with user auth
│   │   ├── analytics/
│   │   │   └── page.tsx        # Analytics dashboard with charts
│   │   ├── keys/
│   │   │   └── page.tsx        # API key management
│   │   ├── tester/
│   │   │   └── page.tsx        # API gateway tester
│   │   └── billing/
│   │       └── page.tsx        # Billing management
│   ├── login/
│   │   └── page.tsx                 # Authentication page
│   ├── register/
│   │   └── page.tsx                 # User registration
│   ├── layout.tsx                       # Root layout with providers
│   └── globals.css                      # Global styles and theme variables
├── components/
│   ├── ui/                            # Reusable UI components
│   ├── navbar.tsx                      # Navigation bar with theme toggle
│   ├── sidebar.tsx                     # Dashboard navigation
│   ├── stat-card.tsx                   # KPI display cards
│   ├── api-key-card.tsx               # API key management cards
│   └── activity-item.tsx               # Activity feed items
├── contexts/
│   ├── theme-context.tsx               # Theme management context
│   └── notification-context.tsx        # Notification system context
├── lib/
│   ├── api.ts                         # API client with authentication
│   └── utils.ts                       # Utility functions
└── package.json


## 🛠️ Tech Stack

### **Frontend Technologies**
- **Next.js 16** - React framework with App Router
- **React 18** - UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Lucide React** - Modern icon library
- **Sonner** - Toast notification system
- **Framer Motion** - Animation library

### **Backend Technologies**
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Redis** - In-memory data store for rate limiting
- **Bcrypt** - Password hashing
- **Crypto** - Secure random key generation

## 🚀 Getting Started

### **Prerequisites**
- **Node.js 18+** - JavaScript runtime
- **npm or yarn** - Package manager
- **MongoDB** - Database instance
- **Redis** - For rate limiting (optional)

### **Installation**

#### **1. Clone Repository**
```bash
git clone https://github.com/Vasantjv-2005/API-INNOVEXIS-PROJECT.git
cd API-INNOVEXIS-PROJECT

#### **2. Install Dependencies**
```bash
npm install
```

#### **3. Configure Environment Variables**
```bash
cp .env.example .env
```

#### **4. Start Development Server**
```bash
npm run dev
```

#### **5. Access Application**
Open your browser and navigate to `http://localhost:3000`1


# Backend environment variables
cd API-BACKEND
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Frontend environment variables
cd API-FRONTEND
cp .env.example .env.local
# Edit .env.local with your API base URL


# Start backend server (port 5000)
cd API-BACKEND
npm run dev

# Start frontend server (port 3000)
cd API-FRONTEND
npm run dev

📊 API Endpoints
Authentication
POST /api/auth/register - User registration
POST /api/auth/login - User login
GET /api/auth/me - Get current user info
API Keys
GET /api/keys - Get user's API keys
POST /api/keys - Create new API key
DELETE /api/keys/:id - Delete API key
Analytics
GET /api/analytics - Get user analytics data
GET /api/analytics/export - Export analytics data
API Gateway
GET /api/gateway/* - Proxy API requests with rate limiting
POST /api/gateway/* - Proxy API requests with rate limiting
Admin
GET /api/admin/users - Get all users
GET /api/admin/analytics - Get system analytics
GET /api/admin/billing - Get billing data
🔐 Security Features
Authentication
JWT Tokens - Secure authentication with expiration
Password Hashing - Bcrypt for secure password storage
Rate Limiting - Redis-based request limiting
API Key Validation - Middleware for API key authentication
Data Protection
Input Validation - Request body and parameter validation
CORS Configuration - Cross-origin resource sharing
Environment Variables - Secure configuration management
Error Handling - Comprehensive error responses
📈 Analytics Features
Real-time Metrics
Total Requests - Track all API requests
Response Time - Monitor API performance
Success Rate - Calculate API success percentage
Endpoint Usage - Track API endpoint popularity
Daily Usage - Time-series usage data
Status Distribution - HTTP status code analytics
Data Visualization
Interactive Charts - Recharts for dynamic data visualization
KPI Cards - Real-time metric displays
Activity Feed - Recent API activities
Performance Metrics - Latency and uptime tracking
Export Functionality - CSV data export
🔑 API Key Management
Key Features
Automatic Generation - Secure random key generation
Plan-based Limits - Free (5 req/min) vs Premium (10 req/min)
Usage Tracking - Real-time usage monitoring
Key Deletion - Secure key removal
Rate Limiting - Per-key request limiting
Activity Logging - Track key usage patterns
Key Security
Secure Generation - Crypto-based random key creation
Plan Enforcement - Automatic rate limit enforcement
Usage Monitoring - Track API key usage
Expiration Handling - Key lifecycle management
Access Control - User-based key permissions
🎨 UI/UX Features
Theme System
Dark/Light Mode - CSS variables for theme switching
Smooth Transitions - Animated theme changes
Persistent Theme - Theme preference saved in localStorage
Responsive Design - Mobile-first design approach
Interactive Elements
Real-time Updates - Live data refresh
Loading States - Skeleton loaders and spinners
Error Handling - User-friendly error messages
Toast Notifications - Success/error feedback
Hover Effects - Interactive UI feedback
Dashboard Layout