# AuthFlow - Production-Ready Full-Stack Authentication Platform

## Project Overview
- **Project Name**: AuthFlow
- **Type**: Full-stack web application (Next.js)
- **Core Functionality**: Enterprise-level authentication system with JWT tokens, role-based access control, and secure cookie management
- **Target Users**: Developers needing production-ready auth implementation

## Tech Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- MongoDB Atlas + Mongoose
- JWT (Access + Refresh Tokens)
- bcrypt
- Zod validation
- React Hook Form

## UI/UX Specification

### Color Palette
- **Primary**: #6366f1 (Indigo)
- **Primary Dark**: #4f46e5
- **Secondary**: #10b981 (Emerald)
- **Accent**: #f59e0b (Amber)
- **Background**: #0f172a (Slate 900)
- **Surface**: #1e293b (Slate 800)
- **Surface Light**: #334155 (Slate 700)
- **Text Primary**: #f8fafc (Slate 50)
- **Text Secondary**: #94a3b8 (Slate 400)
- **Error**: #ef4444 (Red 500)
- **Success**: #22c55e (Green 500)

### Typography
- **Font Family**: "Inter", system-ui, sans-serif
- **Headings**: 
  - H1: 3rem (48px), font-weight: 700
  - H2: 2rem (32px), font-weight: 600
  - H3: 1.5rem (24px), font-weight: 600
- **Body**: 1rem (16px), font-weight: 400
- **Small**: 0.875rem (14px), font-weight: 400

### Spacing System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px

### Components

#### Navbar
- Fixed top navigation
- Logo on left
- Navigation links center (Dashboard, Profile, Admin for admin users)
- User menu + Dark mode toggle on right
- Mobile: Hamburger menu

#### Login Page
- Centered card (max-width: 400px)
- Email input with icon
- Password input with show/hide toggle
- "Remember me" checkbox
- Submit button with loading state
- Link to register page
- Gradient background with animated gradient border

#### Register Page
- Centered card (max-width: 450px)
- Full name input
- Email input
- Password input with strength indicator (4 bars)
- Confirm password input
- Password requirements display
- Submit button with loading state
- Link to login page
- Toast notifications for errors/success

#### Dashboard Page
- Welcome message with user name
- Stats cards (Account age, Last login, Role)
- Quick actions grid
- Recent activity section
- Logout button

#### Profile Page
- Two-column layout (form + info)
- Edit name section
- Change password section
- Save/Cancel buttons
- Validation feedback

#### Admin Page
- User table with pagination
- Columns: Name, Email, Role, Created, Actions
- Role change dropdown
- Search functionality
- Delete user action

### Animations
- Page transitions: fade in (300ms ease)
- Button hover: scale(1.02), box-shadow increase
- Card hover: translateY(-4px)
- Loading spinner: rotate animation
- Toast: slide in from top-right
- Gradient background: subtle animated gradient shift

## Functionality Specification

### Authentication Flow
1. **Register**: Validate inputs → Check existing user → Hash password → Create user → Return success
2. **Login**: Validate inputs → Find user → Compare password → Generate tokens → Set cookies → Return user
3. **Logout**: Clear cookies → Return success
4. **Refresh**: Validate refresh token → Check user exists → Generate new access token → Rotate refresh token → Return success
5. **Auto-refresh**: Middleware checks token expiry → Auto-refresh if needed

### Token System
- Access Token: 15 minutes expiry, stored in httpOnly cookie
- Refresh Token: 7 days expiry, stored in httpOnly cookie, rotated on each use

### Role-Based Access
- **user**: Dashboard, Profile
- **admin**: Dashboard, Profile, Admin panel

### Security Features
- bcrypt salt rounds: 12
- Zod validation on all inputs
- Rate limiting: 5 requests per minute on auth endpoints
- Secure cookie flags: httpOnly, secure, sameSite: 'strict'
- No password in API responses

### Database Schema
```
typescript
User {
  _id: ObjectId
  name: string
  email: string (unique, indexed)
  password: string (hashed)
  role: "user" | "admin" (default: "user")
  refreshToken: string (hashed)
  createdAt: Date
  updatedAt: Date
}
```

## API Endpoints

### POST /api/auth/register
- Input: { name, email, password, confirmPassword }
- Output: { success: true, message: "User registered successfully" }

### POST /api/auth/login
- Input: { email, password }
- Output: { success: true, user: { id, name, email, role } }

### POST /api/auth/logout
- Output: { success: true, message: "Logged out successfully" }

### POST /api/auth/refresh
- Output: { success: true }

### GET /api/user/profile
- Output: { user: { id, name, email, role, createdAt } }

### PUT /api/user/profile
- Input: { name } or { currentPassword, newPassword }
- Output: { success: true, user: {...} }

### GET /api/admin/users (admin only)
- Output: { users: [...] }

### PUT /api/admin/users/:id/role (admin only)
- Input: { role: "user" | "admin" }
- Output: { success: true, user: {...} }

### DELETE /api/admin/users/:id (admin only)
- Output: { success: true, message: "User deleted" }

## Acceptance Criteria

### Authentication
- [ ] User can register with valid credentials
- [ ] User cannot register with existing email
- [ ] User can login with correct credentials
- [ ] User cannot login with wrong credentials
- [ ] Tokens refresh automatically
- [ ] Logout clears all cookies

### Security
- [ ] Passwords are hashed with bcrypt
- [ ] Tokens are stored in httpOnly cookies
- [ ] Rate limiting works on auth endpoints
- [ ] Middleware protects routes
- [ ] Password not returned in API responses

### UI/UX
- [ ] All pages are responsive
- [ ] Loading states are visible
- [ ] Error messages are clear
- [ ] Toast notifications work
- [ ] Dark mode toggle works

### Admin
- [ ] Admin can view all users
- [ ] Admin can change user roles
- [ ] Admin can delete users
- [ ] Non-admin cannot access admin page
