# Todo Application

A full-stack Todo app with Spring Boot backend and React frontend.

**Features**: User authentication, task CRUD, OTP password reset, light/dark theme, responsive design

## Prerequisites

- **Backend**: Java 17+, Maven 3.6+,  PostgreSQL
- **Frontend**: react.js, npm

## Quick Start

### 1. Database Setup (PostgreSQL)

```bash
createdb todo_db
```

### 2. Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Runs on **http://localhost:8080**

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on **http://localhost:5173**

## Configuration

Update `backend/src/main/resources/application.properties`:

```properties
# PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/todo_db
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
```

## Default Test Account

- **Email**: `test@example.com`
- **Password**: `test123`

## API Endpoints

### Auth
```http
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/logout
```

### Tasks
```http
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/{taskid}
DELETE /api/tasks/{taskid}
```

**All task endpoints require JWT token in Authorization header.**

## Features

- ✅ User authentication with JWT
- ✅ Create, read, update, delete tasks
- ✅ Filter by status and priority
- ✅ OTP-based password reset
- ✅ Light/dark theme toggle
- ✅ Responsive design
- ✅ CAPTCHA verification on login
