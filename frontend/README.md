# Todo App Frontend

A modern React frontend for the Todo application built with Vite, Tailwind CSS, and React Router.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Routing and navigation
- **Axios** - HTTP client

## Features

- ✅ User authentication (login/signup) with math CAPTCHA
- ✅ Responsive grid and list views for tasks
- ✅ Create, read, update, delete tasks
- ✅ Filter tasks by status and priority
- ✅ Light/dark theme toggle
- ✅ Password reset with OTP
- ✅ Profile management with role changing
- ✅ Modal-based task editing (no separate detail page)
- ✅ Fully responsive design (mobile + desktop)
- ✅ Clean, minimal UI with smooth animations

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Modal.jsx           # Base modal component
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── ThemeToggle.jsx     # Dark/light mode toggle
│   │   ├── ProfileModal.jsx    # User profile management
│   │   ├── TodoCard.jsx        # Task card component
│   │   ├── TodoDetailModal.jsx # Task details and editing
│   │   ├── DeleteConfirmModal.jsx # Delete confirmation
│   │   ├── CaptchaBox.jsx      # Math CAPTCHA input
│   │   └── OtpInput.jsx        # OTP input component
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Signup.jsx          # Signup page
│   │   └── Todos.jsx           # Main todos page
│   ├── context/
│   │   ├── AuthContext.jsx     # Auth state management
│   │   └── ThemeContext.jsx    # Theme state management
│   ├── api/
│   │   ├── axiosInstance.js    # Axios with JWT interceptor
│   │   ├── auth.js             # Auth API calls
│   │   └── tasks.js            # Tasks API calls
│   ├── utils/
│   │   ├── captcha.js          # CAPTCHA generation logic
│   │   └── validators.js       # Form validation helpers
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React DOM entry point
│   └── index.css               # Global styles with Tailwind
├── index.html                  # HTML entry point
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
└── README.md                   # This file
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm (or yarn)
- Backend API running on `http://localhost:8080`

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm run dev
```

The app will open automatically at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Key Components

### Modal System
All modals (ProfileModal, TodoDetailModal, DeleteConfirmModal) use the base `Modal` component for consistency:
- Backdrop click to close
- Smooth animations
- Keyboard escape support (can be added)
- Customizable sizing

### Authentication Flow
1. User signs up or logs in with email/password
2. Math CAPTCHA verification on both pages
3. JWT token stored in localStorage and context
4. Axios interceptor adds token to all requests
5. 401 errors redirect to login

### Theme System
- Light/dark mode toggle in navbar
- Persisted in localStorage
- Respects system preference on first load
- Dark mode uses Tailwind's `dark:` classes throughout

### Task Management
- Create tasks with name, description, due date, priority
- Edit tasks inline within the detail modal
- Delete tasks with confirmation
- Update status immediately without editing
- Filter by status (Pending/In Progress/Done)
- Filter by priority (Low/Medium/High)
- Toggle between grid and list views

### Form Validation
- Email format validation
- Password strength (minimum 6 characters)
- Name length requirement
- CAPTCHA answer verification
- Password confirmation matching

## API Integration

### Auth Endpoints
```javascript
POST /api/auth/signup        // Register user
POST /api/auth/login         // Login user
POST /api/auth/logout        // Logout user
POST /api/auth/forgot-password  // Generate OTP
POST /api/auth/reset-password   // Reset password with OTP
PUT /api/auth/user/role/{userid}    // Update role
PUT /api/auth/user/update/{userid}  // Update profile
```

### Task Endpoints
```javascript
GET /api/tasks              // Get all tasks for user
POST /api/tasks             // Create new task
PUT /api/tasks/{taskid}     // Update task
DELETE /api/tasks/{taskid}  // Delete task
```

## Styling

- **Tailwind CSS** for all styling
- Custom component classes in `index.css`:
  - `.btn-primary` - Primary button style
  - `.btn-secondary` - Secondary button style
  - `.input-field` - Input field style
  - `.card` - Card component style
  - `.modal-overlay` - Modal overlay
  - `.modal-content` - Modal content container

## Color Scheme

- **Primary**: Indigo-600 (#4f46e5)
- **Background**: White/Gray-50 (light), Gray-900 (dark)
- **Text**: Gray-900 (light), White (dark)
- **Status**: Yellow (pending), Blue (in-progress), Green (done)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance

- Code splitting with React Router
- Lazy loading of components
- Optimized re-renders with React hooks
- Minimal bundle size with Vite

## Development Tips

1. **Hot Module Replacement (HMR)** - Changes are reflected instantly
2. **React DevTools** - Install the extension for debugging
3. **Network Tab** - Check API calls in browser DevTools
4. **Console** - Check for errors and debug logs

## Testing API Locally

Check terminal/console for OTP output when using forgot password feature.

Example OTP flow:
1. Click "Reset Password" in profile modal
2. System generates OTP and prints to console
3. Enter OTP and new password
4. Confirm to reset

## Troubleshooting

### 401 Unauthorized
- Token may have expired
- Clear localStorage and login again
- Check if backend is running

### CORS Errors
- Ensure backend has CORS enabled for `http://localhost:5173`
- Check backend CORS configuration in `SecurityConfig.java`

### Tasks Not Loading
- Verify authentication token is valid
- Check API response in Network tab
- Ensure backend is running on port 8080

## Production Deployment

1. Build the app: `npm run build`
2. Serve the `dist` folder with a static file server
3. Update API base URL in `.env` or `axiosInstance.js`
4. Ensure backend is accessible from production domain
5. Update CORS settings in backend for production URL

## License

Open source, MIT License.
