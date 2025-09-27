# AI Recruitment Platform

A full-stack recruitment platform prototype built with Node.js, PostgreSQL, and React. This platform allows users to register, login, and manage their professional profiles.

## Features

- **User Registration**: Users can sign up with email, password, and profile details
- **User Authentication**: JWT-based authentication system
- **User Profile Management**: Complete profile with professional information, skills, and links
- **Data Validation**: Comprehensive input validation on both frontend and backend
- **Responsive Design**: Modern UI built with React and Tailwind CSS

## Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **helmet** for security headers

### Frontend
- **React 18** with functional components and hooks
- **React Router** for navigation
- **Axios** for API calls
- **Tailwind CSS** for styling
- **Context API** for state management

## Project Structure

```
ai-recruitment-platform/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── database/
│   │   └── schema.sql           # Database schema
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   └── User.js              # User model with database operations
│   ├── routes/
│   │   └── auth.js              # Authentication routes
│   ├── config.env               # Environment variables
│   ├── package.json             # Backend dependencies
│   └── server.js                # Main server file
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js         # Login component
│   │   │   ├── Register.js      # Registration component
│   │   │   └── Profile.js       # User profile component
│   │   ├── contexts/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── App.js               # Main App component
│   │   ├── index.js             # React entry point
│   │   └── index.css             # Global styles with Tailwind
│   ├── package.json             # Frontend dependencies
│   └── tailwind.config.js       # Tailwind configuration
├── package.json                 # Root package.json with scripts
└── README.md                    # This file
```

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **PostgreSQL** (version 12 or higher)
- **npm** or **yarn**

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd ai-recruitment-platform

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

1. **Install PostgreSQL** and start the service:
   ```bash
   # On Ubuntu/Debian
   sudo apt-get install postgresql postgresql-contrib
   sudo systemctl start postgresql
   
   # On macOS with Homebrew
   brew install postgresql
   brew services start postgresql
   ```

2. **Create Database**:
   ```bash
   # Connect to PostgreSQL
   sudo -u postgres psql
   
   # Create database
   CREATE DATABASE recruitment_db;
   
   # Create user (optional)
   CREATE USER your_username WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE recruitment_db TO your_username;
   
   # Exit PostgreSQL
   \q
   ```

3. **Run Database Schema**:
   ```bash
   # Run the schema file
   psql -U postgres -d recruitment_db -f backend/database/schema.sql
   ```

### 3. Environment Configuration

1. **Backend Environment Variables**:
   ```bash
   cd backend
   cp config.env.example config.env  # If you have an example file
   ```
   
   Edit `backend/config.env` with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=recruitment_db
   DB_USER=postgres
   DB_PASSWORD=your_password
   
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=24h
   
   PORT=5000
   NODE_ENV=development
   ```

### 4. Running the Application

#### Option 1: Run Both Services Separately

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

#### Option 2: Run Both Services Together

```bash
# From the root directory
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register a new user | No |
| POST | `/login` | Login user | No |
| GET | `/profile` | Get user profile | Yes |
| PUT | `/profile` | Update user profile | Yes |

### Sample API Usage

#### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "location": "New York, NY",
    "bio": "Experienced software engineer",
    "skills": ["JavaScript", "React", "Node.js"],
    "experienceYears": 5,
    "currentPosition": "Senior Developer",
    "company": "Tech Corp"
  }'
```

#### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

#### Get Profile (with JWT token)
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Database Schema

The application uses a single `users` table with the following structure:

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

## Features Implemented

### Backend Features
- ✅ User registration with email/password
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Input validation with express-validator
- ✅ Database schema with proper constraints
- ✅ Error handling and security headers
- ✅ Profile management (CRUD operations)

### Frontend Features
- ✅ Responsive React components
- ✅ Authentication context and state management
- ✅ Protected routes
- ✅ Form validation
- ✅ Modern UI with Tailwind CSS
- ✅ User profile display and editing
- ✅ Error handling and user feedback

### Security Features
- ✅ Password hashing
- ✅ JWT token authentication
- ✅ CORS configuration
- ✅ Security headers with Helmet
- ✅ Input validation and sanitization
- ✅ SQL injection prevention with parameterized queries

## Development

### Adding New Features

1. **Backend**: Add new routes in `backend/routes/`
2. **Frontend**: Add new components in `frontend/src/components/`
3. **Database**: Update schema in `backend/database/schema.sql`

### Testing

```bash
# Backend tests (if implemented)
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**:
   - Check PostgreSQL is running
   - Verify database credentials in `config.env`
   - Ensure database exists

2. **Port Already in Use**:
   - Change PORT in `config.env`
   - Kill existing processes using the port

3. **CORS Issues**:
   - Check CORS configuration in `server.js`
   - Ensure frontend URL is whitelisted

4. **JWT Token Issues**:
   - Verify JWT_SECRET is set
   - Check token expiration time

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- [ ] Job posting functionality
- [ ] Resume upload and parsing
- [ ] Advanced search and filtering
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] API rate limiting
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline
