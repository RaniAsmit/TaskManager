# Todo Application - Full Stack Setup Guide

A complete Todo application with Spring Boot backend and React frontend. This guide will help you set up and run the application locally.

## Project Overview

- **Backend**: Spring Boot 3.1.5 with JWT authentication, MySQL/PostgreSQL support
- **Frontend**: React 18 with Vite, Tailwind CSS, React Router v6
- **Features**: User auth, task CRUD, OTP-based password reset, light/dark theme, responsive design

## Prerequisites

### For Backend
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+ or PostgreSQL 12+

### For Frontend
- Node.js 16+ and npm (or yarn)

## Quick Start

### Step 1: Database Setup

**For MySQL:**
```bash
# Start MySQL service (if not already running)
# Windows: 
net start MySQL80

# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE todo_db;
EXIT;
```

**For PostgreSQL:**
```bash
# Create database
createdb todo_db
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Copy and configure application.properties
# Edit src/main/resources/application.properties with your DB credentials

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

Backend will start on: **http://localhost:8080**

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will start on: **http://localhost:5173** (opens automatically)

## Database Configuration

### MySQL Configuration (application.properties)

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/todo_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

### PostgreSQL Configuration (application.properties)

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/todo_db
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
```

## Default Test Account

After running both applications:

**Login Credentials:**
- Email: `test@example.com`
- Password: `test123`

Or create a new account in the signup page.

## Features Walkthrough

### 1. Authentication
- Sign up with email, password, and name
- Login with math CAPTCHA verification
- JWT token-based authentication
- Automatic logout on token expiration

### 2. Task Management
- **Create**: Click "New Task" button, fill in details
- **Read**: View all tasks in grid or list view
- **Update**: Click task card, click "Edit" button
- **Delete**: Click "Delete" button in task detail modal

### 3. Task Filtering
- Filter by Status: PENDING, IN_PROGRESS, DONE
- Filter by Priority: LOW, MEDIUM, HIGH
- Toggle between Grid and List views

### 4. User Profile
- Click avatar/name in navbar to open profile modal
- Edit username inline
- Change role (USER/ADMIN)
- Reset password with OTP verification

### 5. Theme Toggle
- Click sun/moon icon in navbar
- Theme preference saved in localStorage
- Supports system preference on first load

## API Endpoints

### Auth Endpoints

```http
# Sign Up
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

```http
# Login
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

# Response includes token and user data
```

```http
# Logout
POST http://localhost:8080/api/auth/logout
Authorization: Bearer {token}
```

### Task Endpoints

```http
# Get all tasks
GET http://localhost:8080/api/tasks
Authorization: Bearer {token}

# Create task
POST http://localhost:8080/api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "task_name": "Buy groceries",
  "description": "Milk, bread, eggs",
  "due_date": "2024-12-31",
  "priority": "HIGH",
  "status": "PENDING"
}

# Update task
PUT http://localhost:8080/api/tasks/{taskid}
Authorization: Bearer {token}
Content-Type: application/json

{
  "task_name": "Updated name",
  "status": "IN_PROGRESS"
}

# Delete task
DELETE http://localhost:8080/api/tasks/{taskid}
Authorization: Bearer {token}
```

## OTP for Password Reset

1. In profile modal, click "Reset Password"
2. System generates 6-digit OTP
3. **OTP will be printed in the backend terminal**
4. Enter OTP and new password in the modal
5. Click "Confirm Reset"

Example terminal output:
```
OTP for john@example.com: 123456
```

## Troubleshooting

### Backend Won't Start

**Error: "Address already in use"**
```bash
# Kill process on port 8080
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

**Error: "Database connection refused"**
- Ensure MySQL/PostgreSQL is running
- Verify credentials in application.properties
- Check database exists

### Frontend Won't Start

**Error: "Port 5173 already in use"**
```bash
# Kill process on port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5173 | xargs kill -9
```

**Error: "CORS error"**
- Ensure backend is running
- Check that CORS is enabled for http://localhost:5173
- Clear browser cache and restart dev server

### 401 Unauthorized

- Clear localStorage: `localStorage.clear()` in browser console
- Logout and login again
- Verify JWT token is valid
- Check backend logs for errors

### OTP Not Visible

- Check backend terminal/console output
- OTP is printed to stdout, not sent via email (for development)
- Make sure you didn't miss the output in the terminal

## Project Structure

```
task-manager/
├── backend/
│   ├── src/main/java/com/todo/
│   │   ├── controller/     # REST controllers
│   │   ├── service/        # Business logic
│   │   ├── repository/     # Data access
│   │   ├── model/          # JPA entities
│   │   ├── dto/            # Data transfer objects
│   │   ├── security/       # JWT, Spring Security
│   │   ├── util/           # Utilities (OTP)
│   │   └── TodoApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Context providers
│   │   ├── api/            # API calls
│   │   ├── utils/          # Helper functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
│
└── README.md (this file)
```

## Development Workflow

### Making Backend Changes

1. Edit files in `backend/src/main/java/com/todo/`
2. Maven will auto-compile (if using IDE)
3. Restart with `mvn spring-boot:run` or auto-reload with DevTools
4. Test with API client (Postman, Insomnia, curl)

### Making Frontend Changes

1. Edit files in `frontend/src/`
2. Vite HMR will auto-refresh (usually)
3. If not, refresh browser manually
4. Check browser console for errors

## Building for Production

### Backend

```bash
cd backend
mvn clean package
java -jar target/todo-app-1.0.0.jar
```

### Frontend

```bash
cd frontend
npm run build
# Output in dist/ folder
```

Deploy the `dist` folder to a static hosting service (Vercel, Netlify, AWS S3, etc.)

## Important Configuration for Production

### Backend (application.properties)
```properties
# Change JWT secret to a strong random value
jwt.secret=your-very-long-secure-random-string-at-least-256-bits

# Update CORS origin to your frontend URL
# In SecurityConfig.java

# Use environment variables for DB credentials
spring.datasource.password=${DB_PASSWORD}
```

### Frontend
```javascript
// Update API base URL in src/api/axiosInstance.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api'
```

## Security Notes

- Passwords are hashed with BCrypt
- JWT tokens expire after 24 hours
- OTP expires after 5 minutes
- CORS is restricted to frontend origin
- All authenticated endpoints require valid JWT
- Role-based access control for user management

## Performance Tips

- Backend uses connection pooling for DB
- Frontend uses lazy loading with React Router
- Code splitting with Vite
- Dark mode CSS uses native `dark:` classes (no JavaScript)
- Minimal dependencies = smaller bundle size

## Support and Debugging

### Enable Debug Logging

**Backend:**
```properties
# In application.properties
logging.level.com.todo=DEBUG
logging.level.org.springframework.security=DEBUG
```

**Frontend:**
```javascript
// Add to src/api/axiosInstance.js
axiosInstance.interceptors.request.use(config => {
  console.log('API Request:', config)
  return config
})
```

### Useful Commands

```bash
# Backend - check logs in real-time
mvn spring-boot:run | grep -E "ERROR|WARN|OTP"

# Frontend - open DevTools
# F12 or Ctrl+Shift+I (Windows)
# Cmd+Option+I (Mac)

# Check running processes
# Windows
netstat -ano | findstr LISTENING

# Linux/Mac
lsof -i -P -n | grep LISTEN
```

## FAQ

**Q: Can I use a different database?**
A: Yes, just update the JDBC URL and Hibernate dialect in `application.properties`. Supported: MySQL, PostgreSQL, H2, etc.

**Q: How do I reset the database?**
A: Delete the database and recreate it, or set `spring.jpa.hibernate.ddl-auto=create-drop`

**Q: Can I deploy both frontend and backend on the same server?**
A: Yes, build frontend to `dist/`, serve it from Spring Boot's `static/` folder

**Q: How do I increase JWT expiration time?**
A: Change `jwt.expiration` in `application.properties` (value in milliseconds)

**Q: Is the OTP really sent via email in development?**
A: No, it's printed to console for development convenience. For production, integrate a real email service.

## License

MIT License - feel free to use this project as a template for your applications.

---

Happy coding! For issues or questions, check the individual README files in `backend/` and `frontend/` directories.
