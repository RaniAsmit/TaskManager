# Todo App - Spring Boot Backend

A Spring Boot REST API backend for a Todo application with user authentication and task management.

## Project Structure

```
backend/
  src/main/java/com/todo/
    controller/     → UserController, TaskController
    service/        → UserService, TaskService
    repository/     → UserRepository, TaskRepository
    model/          → User, Task (JPA entities)
    dto/            → Request/Response DTOs
    security/       → JWT, Spring Security configuration
    util/           → OtpStore utility
  src/main/resources/
    application.properties
  pom.xml
```

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+ or PostgreSQL
- Git

## Setup Instructions

### 1. Database Setup

**For MySQL:**
```sql
CREATE DATABASE todo_db;
```

**For PostgreSQL:**
```sql
CREATE DATABASE todo_db;
```

### 2. Configure Database Connection

Edit `src/main/resources/application.properties`:

**For MySQL:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/todo_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password_here
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

**For PostgreSQL:**
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/todo_db
spring.datasource.username=postgres
spring.datasource.password=your_password_here
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
```

### 3. Build and Run

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The server will start on `http://localhost:8080`

## API Endpoints

### Authentication APIs

#### Sign Up
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGc...",
    "userid": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER"
  }
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer <token>
```

#### Forgot Password
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Reset Password
```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "email": "john@example.com",
  "otp": "123456",
  "newPassword": "newpassword123"
}
```

#### Update Role
```http
PUT /api/auth/user/role/{userid}
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "ADMIN"
}
```

#### Update User
```http
PUT /api/auth/user/update/{userid}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name"
}
```

### Task APIs

#### Create Task
```http
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "task_name": "Buy groceries",
  "description": "Buy milk and bread",
  "due_date": "2024-12-31",
  "status": "PENDING",
  "priority": "HIGH"
}
```

#### Get All Tasks
```http
GET /api/tasks
Authorization: Bearer <token>
```

#### Update Task
```http
PUT /api/tasks/{taskid}
Authorization: Bearer <token>
Content-Type: application/json

{
  "task_name": "Updated task",
  "status": "IN_PROGRESS",
  "priority": "MEDIUM"
}
```

#### Delete Task
```http
DELETE /api/tasks/{taskid}
Authorization: Bearer <token>
```

## Response Format

All API responses follow a consistent format:

```json
{
  "success": true/false,
  "message": "Description of result",
  "data": {
    // Response data (null if not applicable)
  }
}
```

## Database Schema

### User Table
- `userid` (PK, auto-increment)
- `name` (varchar, not null)
- `email` (varchar, unique, not null)
- `password` (varchar, not null)
- `role` (enum: USER/ADMIN, default: USER)

### Task Table
- `taskid` (PK, auto-increment)
- `task_name` (varchar, not null)
- `description` (text)
- `due_date` (date)
- `status` (enum: PENDING/IN_PROGRESS/DONE, default: PENDING)
- `priority` (enum: LOW/MEDIUM/HIGH, default: MEDIUM)
- `userid` (FK → user.userid, not null)

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **BCrypt Password Hashing**: Passwords are hashed with BCrypt
- **CORS Configuration**: Enabled for `http://localhost:5173` (Vite dev server)
- **Token Blacklist**: Logout support through in-memory token blacklist
- **OTP Authentication**: 6-digit OTP for password reset, expires in 5 minutes

## OTP System

When you generate an OTP for password reset:
1. A 6-digit OTP is generated
2. OTP is printed to the terminal console
3. OTP is stored in-memory for 5 minutes
4. User can use this OTP to reset their password

Check the terminal/console for OTP output.

## Configuration

Key configurations in `application.properties`:

```properties
# Server port
server.port=8080

# JWT expiration (24 hours in milliseconds)
jwt.expiration=86400000

# JWT secret (change in production)
jwt.secret=mySecretKeyForJwtTokenGenerationAndValidationPurposeMustBeLongEnough
```

## Development Tips

1. Passwords are automatically hashed using BCrypt - never store plain text passwords
2. OTP system prints to console for development purposes
3. Token blacklist is in-memory - will be cleared on server restart
4. CORS is configured for the Vite dev server on port 5173
5. All endpoints (except auth) require JWT authentication

## Error Handling

- **400 Bad Request**: Invalid input data
- **401 Unauthorized**: Missing or invalid authentication token
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server-side error

## Testing with cURL

### Sign Up
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```

### Create Task
```bash
curl -X POST http://localhost:8080/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"task_name":"My Task","priority":"HIGH"}'
```

## Production Considerations

1. Change `jwt.secret` to a secure, long random string
2. Use environment variables for sensitive configurations
3. Enable HTTPS/SSL in production
4. Implement persistent token blacklist (database/Redis)
5. Add request validation and error logging
6. Implement rate limiting
7. Use a real email service for OTP delivery
8. Enable CORS only for trusted origins

## License

This project is open source and available under the MIT License.
