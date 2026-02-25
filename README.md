# AuthFlow - Production-Ready Authentication Platform

A secure, enterprise-level authentication system built with Next.js 14, TypeScript, MongoDB, and JWT tokens. Designed for production deployment on Vercel with serverless architecture.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green) ![License](https://img.shields.io/badge/License-MIT-yellow)
## Demo link
https://drive.google.com/drive/folders/1eKrqgc7TvBU1ruspoBe4feicq2XNuuvr?usp=drive_link
## 🚀 Features

### Authentication & Security
- **JWT Token System**: Access tokens (15 min) + Refresh tokens (7 days)
- **Secure Cookies**: HTTP-only, secure, sameSite: strict
- **Password Hashing**: bcrypt with 12 salt rounds
- **Rate Limiting**: 5 requests/minute on auth endpoints
- **Input Validation**: Zod schema validation on frontend and backend
- **Role-Based Access Control**: User and Admin roles

### User Management
- User registration and login
- Profile management (name, password)
- Admin dashboard for user management
- Role assignment (user/admin)

### UI/UX
- Modern SaaS-style dark theme
- Fully responsive design
- Loading states and toast notifications
- Password strength indicator
- Smooth animations and transitions

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | MongoDB Atlas + Mongoose |
| Authentication | JWT (jsonwebtoken) |
| Styling | Tailwind CSS |
| Validation | Zod + React Hook Form |
| Deployment | Vercel |

## 📁 Project Structure

```
authflow/
├── app/                        # Next.js App Router pages
│   ├── api/                   # API routes
│   │   ├── auth/             # Auth endpoints
│   │   │   ├── register/    # POST - User registration
│   │   │   ├── login/       # POST - User login
│   │   │   ├── logout/      # POST - User logout
│   │   │   └── refresh/     # POST - Token refresh
│   │   ├── user/            # User endpoints
│   │   │   └── profile/    # GET/PUT - Profile management
│   │   └── admin/           # Admin endpoints
│   │       └── users/      # User CRUD operations
│   ├── login/               # Login page
│   ├── register/            # Registration page
│   ├── dashboard/           # User dashboard
│   ├── profile/             # Profile settings
│   ├── admin/               # Admin panel
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── Navbar.tsx          # Navigation bar
│   ├── ProtectedRoute.tsx  # Auth protection wrapper
│   ├── LoadingSpinner.tsx  # Loading indicator
│   └── ToastProvider.tsx   # Toast notifications
├── lib/                    # Utility libraries
│   ├── db.ts               # MongoDB connection
│   ├── auth.ts             # Auth utilities
│   ├── auth-middleware.ts  # JWT verification (Edge-safe)
│   ├── rateLimit.ts        # Rate limiting
│   └── validators.ts       # Zod schemas
├── models/                 # Database models
│   └── User.ts             # User schema
├── middleware.ts           # Next.js middleware
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind config
└── tsconfig.json           # TypeScript config
```

## 🔐 Security Implementation

### Token Flow
1. User submits credentials → Server validates → Returns access + refresh tokens
2. Access token (15 min) used for API authorization
3. Refresh token (7 days) stored in hashed form in database
4. On access token expiry → Client uses refresh token → Server issues new tokens
5. Refresh token is rotated on each use (new token generated, old invalidated)

### Cookie Configuration
```
typescript
// Access Token Cookie
{
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 15 * 60,  // 15 minutes
  path: '/'
}

// Refresh Token Cookie
{
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60,  // 7 days
  path: '/'
}
```

### Middleware Protection
- All routes protected by default via middleware
- Public paths explicitly whitelisted
- Role-based access control for admin routes
- Automatic token refresh handled transparently

## 🏗 Architecture Overview

### Serverless MongoDB Connection
The database connection is cached globally to prevent creating new connections on every serverless function invocation:

```
typescript
// Connection is cached in global object
let cached = global.mongoose || { conn: null, promise: null };
// Reuse existing connection if available
```

### Edge-Safe Middleware
Middleware uses a separate JWT verification module without mongoose imports to ensure Edge runtime compatibility:

```
typescript
// lib/auth-middleware.ts - No mongoose imports
export function verifyAccessToken(token: string): TokenPayload | null
```

## 📝 Setup Instructions

### Prerequisites
- Node.js 20 LTS
- MongoDB Atlas account (or local MongoDB)

### Installation

```
bash
# Clone repository
git clone <repo-url>
cd authflow

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_ACCESS_SECRET` | Secret for access tokens (32+ chars) | Yes |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens (32+ chars) | Yes |
| `NODE_ENV` | Environment (development/production) | Yes |

Generate secure JWT secrets:
```
bash
openssl rand -base64 32
```

### Run Development Server

```
bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```
bash
npm run build
npm start
```

## ☁️ Vercel Deployment

### 1. Prepare Repository
```
bash
# Create GitHub repository
git init
git add .
git commit -m "Initial commit"
```

### 2. Deploy to Vercel
1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Configure project:
   - Framework Preset: Next.js
   - Build Command: `next build`
   - Output Directory: `.next`

### 3. Environment Variables
Add these in Vercel Dashboard → Settings → Environment Variables:

```
MONGODB_URI=mongodb+srv://...
JWT_ACCESS_SECRET=<generated-secret>
JWT_REFRESH_SECRET=<generated-secret>
NODE_ENV=production
```

### 4. Network Access (MongoDB Atlas)
In MongoDB Atlas → Network Access:
- Add IP: `0.0.0.0/0` (allow all) or Vercel IP ranges

## 🎯 Production Validation Checklist

- [ ] User registration works
- [ ] User login works  
- [ ] Token refresh works automatically
- [ ] Logout clears cookies properly
- [ ] Protected routes block unauthorized access
- [ ] Admin route blocks non-admin users
- [ ] MongoDB connection is properly cached
- [ ] No runtime errors in production

## 📋 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register new user | Public |
| POST | /api/auth/login | Login user | Public |
| POST | /api/auth/logout | Logout user | Required |
| POST | /api/auth/refresh | Refresh access token | Required |
| GET | /api/user/profile | Get user profile | Required |
| PUT | /api/user/profile | Update profile | Required |
| GET | /api/admin/users | List all users | Admin |
| PUT | /api/admin/users/:id | Update user role | Admin |
| DELETE | /api/admin/users/:id | Delete user | Admin |

## 💼 Resume Bullet Points

- Built a production-ready full-stack authentication platform using Next.js 14, TypeScript, and MongoDB
- Implemented secure JWT token system with access/refresh tokens, HTTP-only cookies, and automatic token rotation
- Designed role-based access control (RBAC) with admin and user roles
- Developed Edge-safe middleware for route protection without database dependencies
- Configured rate limiting and input validation for security against common attacks

## 🎤 60-Second Project Explanation

I built AuthFlow, a production-ready authentication system with Next.js and MongoDB. It uses JWT tokens stored in HTTP-only cookies for maximum security. The key feature is automatic token refresh - when the access token expires, the system transparently issues a new one using the refresh token, providing seamless user experience. I also implemented role-based access control where admins can manage users through a dedicated dashboard. The entire system is designed for serverless deployment on Vercel with properly cached database connections.

## 🔬 Deep Technical Explanation

### JWT Flow
1. **Login**: Server validates credentials, generates access token (15 min) and refresh token (7 days)
2. **Storage**: Access token in memory, refresh token as HTTP-only cookie
3. **Requests**: Access token sent in Authorization header
4. **Expiry**: When access token expires, client calls /api/auth/refresh with refresh token
5. **Verification**: Server checks refresh token validity against hashed version in database
6. **Rotation**: Old refresh token is invalidated, new one issued

### Refresh Token Handling
- Stored in hashed form in MongoDB (bcrypt)
- Rotated on each refresh request (old invalidated, new issued)
- Invalidated on logout
- Single token per user (new login invalidates previous)

### Edge Middleware Logic
1. Check if path is public (whitelist)
2. Extract tokens from cookies
3. Verify access token
4. If expired, allow API route to handle refresh
5. Add user info to request headers for API routes
6. Check admin role for protected paths

### Serverless DB Connection
- Connection cached in global object to prevent recreation
- Prevents connection limit exhaustion in serverless
- Connection established on first request
- Subsequent requests reuse connection

## 🔮 Future Improvements

- Email verification
- Password reset functionality  
- OAuth integration (Google, GitHub)
- Two-factor authentication
- Redis for rate limiting in production
- Audit logging

## 📄 License

MIT License - Feel free to use for your projects.

---

Built with ❤️ using Next.js and MongoDB
