# AI Recruitment Platform - API Documentation

## Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [API Endpoints](#api-endpoints)
4. [Request/Response Examples](#requestresponse-examples)
5. [Error Handling](#error-handling)
6. [Database Schema](#database-schema)
7. [Data Models](#data-models)

## Overview

The AI Recruitment Platform API provides endpoints for user authentication and profile management. The API is built with Node.js, Express.js, and PostgreSQL.

**Base URL**: `http://localhost:5000`
**API Version**: v1
**Content-Type**: `application/json`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## API Endpoints

### 1. User Registration

**POST** `/api/auth/register`

Register a new user account.

#### Request Body
```json
{
  "email": "string (required, valid email)",
  "password": "string (required, min 6 characters)",
  "firstName": "string (required)",
  "lastName": "string (required)",
  "phone": "string (optional, valid phone number)",
  "location": "string (optional)",
  "bio": "string (optional)",
  "skills": "array of strings (optional)",
  "experienceYears": "number (optional, non-negative integer)",
  "currentPosition": "string (optional)",
  "company": "string (optional)",
  "linkedinUrl": "string (optional, valid URL)",
  "githubUrl": "string (optional, valid URL)",
  "portfolioUrl": "string (optional, valid URL)"
}
```

#### Response
**Success (201 Created)**
```json
{
  "message": "User registered successfully",
  "token": "jwt-token-string",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Error (400 Bad Request)**
```json
{
  "error": "Validation failed",
  "details": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

**Error (409 Conflict)**
```json
{
  "error": "User with this email already exists"
}
```

### 2. User Login

**POST** `/api/auth/login`

Authenticate user and return JWT token.

#### Request Body
```json
{
  "email": "string (required, valid email)",
  "password": "string (required)"
}
```

#### Response
**Success (200 OK)**
```json
{
  "message": "Login successful",
  "token": "jwt-token-string",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Error (401 Unauthorized)**
```json
{
  "error": "Invalid email or password"
}
```

### 3. Get User Profile

**GET** `/api/auth/profile`

Get current user's profile information.

**Headers**: `Authorization: Bearer <token>`

#### Response
**Success (200 OK)**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "location": "New York, NY",
    "bio": "Experienced software engineer",
    "skills": ["JavaScript", "React", "Node.js"],
    "experienceYears": 5,
    "currentPosition": "Senior Software Engineer",
    "company": "Tech Corp",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "githubUrl": "https://github.com/johndoe",
    "portfolioUrl": "https://johndoe.dev",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error (401 Unauthorized)**
```json
{
  "error": "Access token required"
}
```

**Error (404 Not Found)**
```json
{
  "error": "User not found"
}
```

### 4. Update User Profile

**PUT** `/api/auth/profile`

Update current user's profile information.

**Headers**: `Authorization: Bearer <token>`

#### Request Body
```json
{
  "firstName": "string (optional)",
  "lastName": "string (optional)",
  "phone": "string (optional, valid phone number)",
  "location": "string (optional)",
  "bio": "string (optional)",
  "skills": "array of strings (optional)",
  "experienceYears": "number (optional, non-negative integer)",
  "currentPosition": "string (optional)",
  "company": "string (optional)",
  "linkedinUrl": "string (optional, valid URL)",
  "githubUrl": "string (optional, valid URL)",
  "portfolioUrl": "string (optional, valid URL)"
}
```

#### Response
**Success (200 OK)**
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "location": "New York, NY",
    "bio": "Updated bio",
    "skills": ["JavaScript", "React", "Node.js", "Python"],
    "experienceYears": 6,
    "currentPosition": "Lead Software Engineer",
    "company": "Tech Corp",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "githubUrl": "https://github.com/johndoe",
    "portfolioUrl": "https://johndoe.dev",
    "updatedAt": "2024-01-15T11:45:00.000Z"
  }
}
```

**Error (400 Bad Request)**
```json
{
  "error": "Validation failed",
  "details": [
    {
      "msg": "Valid phone number required",
      "param": "phone",
      "location": "body"
    }
  ]
}
```

### 5. Health Check

**GET** `/health`

Check API server status.

#### Response
**Success (200 OK)**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development"
}
```

## Request/Response Examples

### Complete Registration Flow

1. **Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane.smith@example.com",
    "password": "securepassword123",
    "firstName": "Jane",
    "lastName": "Smith",
    "phone": "+1987654321",
    "location": "San Francisco, CA",
    "bio": "Product manager with technical background",
    "skills": ["Product Management", "Agile", "User Research"],
    "experienceYears": 7,
    "currentPosition": "Senior Product Manager",
    "company": "Innovation Inc"
  }'
```

2. **Login User**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane.smith@example.com",
    "password": "securepassword123"
  }'
```

3. **Get Profile (using token from login)**
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

4. **Update Profile**
```bash
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "bio": "Updated bio with more details",
    "skills": ["Product Management", "Agile", "User Research", "Data Analysis"],
    "experienceYears": 8
  }'
```

## Error Handling

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid request data |
| 401 | Unauthorized - Authentication required or invalid |
| 403 | Forbidden - Valid token but insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error - Server error |

### Error Response Format

```json
{
  "error": "Error message",
  "details": [
    {
      "msg": "Detailed error message",
      "param": "fieldName",
      "location": "body"
    }
  ]
}
```

### Common Error Scenarios

1. **Validation Errors**
   - Invalid email format
   - Password too short
   - Invalid URL format
   - Invalid phone number format

2. **Authentication Errors**
   - Missing or invalid JWT token
   - Expired token
   - User not found

3. **Business Logic Errors**
   - Email already exists during registration
   - User account deactivated

## Database Schema

### Users Table

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    location VARCHAR(255),
    bio TEXT,
    skills TEXT[],
    experience_years INTEGER DEFAULT 0,
    current_position VARCHAR(255),
    company VARCHAR(255),
    linkedin_url VARCHAR(255),
    github_url VARCHAR(255),
    portfolio_url VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Indexes

```sql
-- Email index for faster lookups
CREATE INDEX idx_users_email ON users(email);

-- Active users index for filtering
CREATE INDEX idx_users_active ON users(is_active);
```

### Triggers

```sql
-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
```

## Data Models

### User Model

```javascript
{
  id: number,                    // Primary key
  email: string,                 // Unique email address
  password_hash: string,         // Hashed password (bcrypt)
  first_name: string,            // User's first name
  last_name: string,             // User's last name
  phone: string,                 // Phone number (optional)
  location: string,              // Location (optional)
  bio: string,                   // User biography (optional)
  skills: string[],              // Array of skills (optional)
  experience_years: number,      // Years of experience (default: 0)
  current_position: string,      // Current job title (optional)
  company: string,               // Current company (optional)
  linkedin_url: string,          // LinkedIn profile URL (optional)
  github_url: string,            // GitHub profile URL (optional)
  portfolio_url: string,         // Portfolio website URL (optional)
  is_active: boolean,            // Account status (default: true)
  created_at: timestamp,         // Account creation timestamp
  updated_at: timestamp          // Last update timestamp
}
```

### JWT Token Payload

```javascript
{
  userId: number,                // User ID
  email: string,                 // User email
  iat: number,                   // Issued at timestamp
  exp: number                    // Expiration timestamp
}
```

### API Response Models

#### User Profile Response
```javascript
{
  user: {
    id: number,
    email: string,
    firstName: string,
    lastName: string,
    phone: string | null,
    location: string | null,
    bio: string | null,
    skills: string[] | null,
    experienceYears: number,
    currentPosition: string | null,
    company: string | null,
    linkedinUrl: string | null,
    githubUrl: string | null,
    portfolioUrl: string | null,
    createdAt: string,           // ISO 8601 timestamp
    updatedAt: string            // ISO 8601 timestamp
  }
}
```

#### Authentication Response
```javascript
{
  message: string,               // Success message
  token: string,                 // JWT token
  user: {
    id: number,
    email: string,
    firstName: string,
    lastName: string
  }
}
```

## Security Considerations

1. **Password Security**
   - Passwords are hashed using bcrypt with salt rounds of 10
   - Minimum password length of 6 characters

2. **JWT Security**
   - Tokens expire after 24 hours (configurable)
   - Secret key should be strong and kept secure
   - Tokens are validated on every protected request

3. **Input Validation**
   - All inputs are validated and sanitized
   - SQL injection prevention through parameterized queries
   - XSS protection through input sanitization

4. **CORS Configuration**
   - Configured for specific origins in production
   - Credentials allowed for authenticated requests

5. **Security Headers**
   - Helmet.js for security headers
   - Content Security Policy
   - X-Frame-Options protection

## Rate Limiting

Currently not implemented, but recommended for production:
- Implement rate limiting for authentication endpoints
- Consider implementing per-user rate limits
- Add request throttling for profile updates

## API Versioning

Current version: v1
- No versioning in URL currently
- Future versions should include version in URL: `/api/v1/auth/...`

## Testing

### Test Data
The database schema includes sample data for testing:
- john.doe@example.com (password: password)
- jane.smith@example.com (password: password)

### Manual Testing
Use the provided curl examples or tools like Postman to test the API endpoints.

### Automated Testing
Consider implementing:
- Unit tests for individual functions
- Integration tests for API endpoints
- End-to-end tests for complete user flows

## Deployment Notes

1. **Environment Variables**
   - Set strong JWT_SECRET in production
   - Use environment-specific database credentials
   - Configure CORS for production domains

2. **Database**
   - Use connection pooling in production
   - Implement database backups
   - Consider read replicas for scaling

3. **Monitoring**
   - Implement logging for API requests
   - Add health check monitoring
   - Set up error tracking and alerting

## Support

For API support or questions:
- Check the error responses for detailed error information
- Verify request format matches the documentation
- Ensure proper authentication headers are included
- Check database connectivity and configuration
