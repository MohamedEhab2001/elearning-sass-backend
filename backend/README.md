# E-Learning SaaS Backend

Multi-tenant SaaS platform backend built with NestJS microservices architecture.

## Architecture Overview

This is a **monorepo** containing multiple microservices that communicate via TCP transport:

- **API Gateway** (`apps/api-gateway`) - Main HTTP entry point for frontend applications
- **Auth Service** (`apps/auth-service`) - Authentication, authorization, and user management
- **Instructor Service** (`apps/instructor-service`) - Instructor profiles and academy management (stub)
- **Course Service** (`apps/course-service`) - Course content and enrollment (stub)
- **Payment Service** (`apps/payment-service`) - Payment processing and subscriptions (stub)
- **UI Config Service** (`apps/ui-config-service`) - Server-driven UI configuration (stub)
- **Notification Service** (`apps/notification-service`) - Email and notifications (stub)

### Shared Libraries

- **@app/common** - Shared DTOs, decorators, guards, and interfaces
- **@app/config** - Configuration management
- **@app/messaging** - Microservice client utilities and message patterns

## Technology Stack

- **NestJS** - Backend framework
- **MongoDB** with **Mongoose** - Database
- **JWT** - Authentication
- **TypeScript** - Language
- **TCP Transport** - Microservice communication

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (via Docker or local)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
```

### Running with Docker

```bash
# Start MongoDB
docker-compose up -d mongodb

# Start all services (when Dockerfiles are ready)
docker-compose up
```

### Running Locally

```bash
# Start Auth Service (in one terminal)
npm run start:auth-service

# Start API Gateway (in another terminal)
npm run start:api-gateway
```

The services will be available at:
- API Gateway: http://localhost:3000/api
- Auth Service: TCP localhost:3001

## API Endpoints

All endpoints are prefixed with `/api`.

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login and get tokens | No |
| POST | `/auth/refresh` | Refresh access token | No |
| GET | `/auth/me` | Get current user | Yes |
| POST | `/auth/request-email-verification` | Request email verification | No |
| POST | `/auth/verify-email` | Verify email with token | No |
| POST | `/auth/request-password-reset` | Request password reset | No |
| POST | `/auth/reset-password` | Reset password with token | No |

### Example Requests

#### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "instructor@example.com",
    "password": "SecurePass123",
    "role": "instructor",
    "name": "John Doe"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "instructor@example.com",
    "password": "SecurePass123"
  }'
```

#### Get Current User
```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Project Structure

```
backend/
├── apps/                      # Microservices
│   ├── api-gateway/          # HTTP API Gateway
│   │   └── src/
│   │       ├── modules/      # Feature modules
│   │       │   └── auth/     # Auth HTTP endpoints
│   │       ├── strategies/   # Passport strategies
│   │       └── main.ts       # Entry point
│   ├── auth-service/         # Auth microservice
│   │   └── src/
│   │       ├── modules/
│   │       │   ├── auth/     # Auth business logic
│   │       │   └── user/     # User management
│   │       ├── schemas/      # Mongoose schemas
│   │       └── main.ts
│   └── [other-services]/     # Future services (stubs)
├── libs/                      # Shared libraries
│   ├── common/               # DTOs, guards, decorators
│   ├── config/               # Configuration
│   └── messaging/            # Microservice patterns
├── docker-compose.yml
├── .env.example
└── package.json
```

## How Microservices Communicate

1. **Frontend** makes HTTP request to **API Gateway**
2. **API Gateway** validates JWT (if required)
3. **API Gateway** sends message to appropriate microservice via TCP
4. **Microservice** processes request and responds
5. **API Gateway** returns HTTP response to frontend

Example flow for login:
```
Frontend → POST /api/auth/login → API Gateway
  → TCP message to Auth Service
  → Auth Service validates credentials
  → Returns JWT tokens
API Gateway → Returns tokens to Frontend
```

## Authentication Flow

1. **Register**: User registers with email/password, receives JWT tokens
2. **Login**: User logs in, receives access token (15min) and refresh token (7d)
3. **Access Protected Routes**: Include `Authorization: Bearer <accessToken>` header
4. **Refresh Token**: When access token expires, use refresh token to get new access token
5. **Email Verification**: (Optional) Verify email using token-based flow

## Adding New Microservices

To add a new microservice:

1. Create new app in `apps/` directory
2. Add service to `nest-cli.json`
3. Register service in `libs/messaging/src/messaging.module.ts`
4. Define message patterns in `libs/messaging/src/constants/message-patterns.constant.ts`
5. Create module in API Gateway to expose HTTP endpoints
6. Update `docker-compose.yml` if needed

## Environment Variables

See `.env.example` for all available configuration options.

Key variables:
- `MONGO_URI` - MongoDB connection string
- `JWT_ACCESS_TOKEN_SECRET` - Secret for access tokens
- `JWT_REFRESH_TOKEN_SECRET` - Secret for refresh tokens
- `AUTH_SERVICE_HOST/PORT` - Auth service connection

## Development Scripts

```bash
# Start API Gateway in watch mode
npm run start:api-gateway

# Start Auth Service in watch mode
npm run start:auth-service

# Build all services
npm run build

# Run tests
npm run test

# Lint
npm run lint
```

## Security Features

- Bcrypt password hashing (10 rounds)
- JWT-based authentication
- Global validation pipe (whitelist, transform, forbidNonWhitelisted)
- Role-based access control (RBAC) ready
- CORS configuration
- Token expiration (access: 15m, refresh: 7d)

## Multi-Tenancy

The system is designed for multi-tenancy:
- Each instructor can have their own "academy" (tenantId)
- User model includes optional `tenantId` field
- Future services will filter data by tenantId
- UI Config service will customize branding per tenant

## Next Steps

1. Implement remaining microservices (instructor, course, payment, etc.)
2. Add email service integration for verification emails
3. Implement role-based guards (@Roles decorator)
4. Add API documentation (Swagger)
5. Implement proper logging and monitoring
6. Add integration tests
7. Set up CI/CD pipeline
8. Create Dockerfiles for all services
9. Implement API rate limiting
10. Add database migrations

## Notes

- Email verification and password reset tokens are generated but emails are not sent (TODO: integrate email service)
- All stub services are ready for implementation
- JWT guards are applied globally; use `@Public()` decorator to skip authentication
- The system uses TCP transport for simplicity; can be switched to Redis for production

## License

Private
