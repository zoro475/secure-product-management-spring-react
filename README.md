# Secure Product Management - Spring Boot + React

Full-stack application with JWT RSA authentication and CRUD Product management.

## Tech Stack

### Backend
- **Spring Boot 3.3** with Spring Security OAuth2 Resource Server
- **JWT** with RSA Public/Private Key (asymmetric signing)
- **PostgreSQL** with FlywayDB migrations
- **Redis** for Refresh Token storage
- **Users ↔ Roles**: Many-to-Many relationship

### Frontend
- **React 18** with Vite
- **Axios** with interceptors for automatic token refresh
- **In-memory Access Token** (NOT localStorage) + HttpOnly Cookie Refresh Token

## Security Features
- ✅ JWT signed with RSA Private Key, verified with Public Key
- ✅ Access Token stored in memory (XSS-safe)
- ✅ Refresh Token stored in HttpOnly cookie (JavaScript cannot access)
- ✅ Refresh Token persisted in Redis with TTL
- ✅ Token rotation on refresh
- ✅ RSA keys loaded from environment variables (not hardcoded)
- ✅ `.env` files excluded from version control

## Prerequisites
- Java 21+
- Node.js 18+
- PostgreSQL 15+
- Redis 7+

## Setup

### 1. Generate RSA Keys
```bash
openssl genrsa -out private.pem 2048
openssl rsa -in private.pem -pubout -out public.pem
```

### 2. Backend Setup
```bash
cd backend
# Create .env file (see .env.example)
cp .env.example .env
# Edit .env with your RSA keys and database credentials
./mvnw spring-boot:run
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Redis (Docker)
```bash
docker run -d --name redis -p 6379:6379 redis:7-alpine
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns access token + refresh cookie |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Logout, clears refresh token |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (paginated) |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products` | Create product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |
