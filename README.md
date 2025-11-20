# E-Learning SaaS Backend

A comprehensive multi-tenant SaaS platform backend built with NestJS microservices architecture, designed for scalable e-learning platforms.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Microservices](#microservices)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Docker Setup](#docker-setup)
- [API Documentation](#api-documentation)
- [Development](#development)
- [Testing](#testing)
- [Project Structure](#project-structure)

## Overview

This backend system provides a complete multi-tenant e-learning platform with:

- **Multi-tenancy**: Each tenant (institution/instructor) has isolated data and custom branding
- **Microservices Architecture**: Independent, scalable services communicating via TCP
- **Payment Processing**: Integrated Paymob (Egypt) and Stripe (International) payment gateways
- **Email Service**: Centralized email service with ZeptoMail SMTP integration
- **Admin Dashboard**: Comprehensive super admin controls for platform management
- **Security**: JWT authentication, role-based access control, rate limiting
- **Domain Configuration**: Custom domain support for multi-tenant isolation

## Architecture

The platform uses a microservices architecture with the following components:

```
┌─────────────────┐
│   API Gateway   │  ← Entry point (Port 3000)
│    (Port 3000)  │
└────────┬────────┘
         │
         ├─────────────────────────────────────────────────────┐
         │                                                       │
    ┌────▼─────┐  ┌──────────┐  ┌────────┐  ┌──────────┐  ┌────────┐
    │   Auth   │  │ Instructor│  │ Course │  │  Payment │  │ Tenant │
    │ Service  │  │  Service  │  │Service │  │ Service  │  │Service │
    │ (3001)   │  │  (3002)   │  │ (3003) │  │  (3004)  │  │ (3006) │
    └──────────┘  └──────────┘  └────────┘  └──────────┘  └────────┘
         │             │             │            │             │
    ┌────▼─────┐  ┌───▼──────┐  ┌───▼────┐  ┌────▼─────┐  ┌───▼────┐
    │  Email   │  │ Progress │  │   UI   │  │Notification│  │ MongoDB│
    │ Service  │  │ Service  │  │ Config │  │  Service   │  │        │
    │ (3007)   │  │  (3009)  │  │ (3007) │  │  (3008)    │  │ (27017)│
    └──────────┘  └──────────┘  └────────┘  └────────────┘  └────────┘
```

## Microservices

### 1. API Gateway (Port 3000)
- **Purpose**: Single entry point for all client requests
- **Features**:
  - Request routing to microservices
  - Authentication & authorization
  - Rate limiting & throttling
  - CORS configuration
  - Request/response logging
  - Health checks

### 2. Auth Service (Port 3001)
- **Purpose**: User authentication and authorization
- **Features**:
  - User registration & login
  - JWT token generation & validation
  - Password reset & email verification
  - Refresh token management
  - Role-based access control (Admin, Instructor, Student)

### 3. Instructor Service (Port 3002)
- **Purpose**: Instructor profile and tenant management
- **Features**:
  - Instructor profile CRUD operations
  - Tenant management (create, update, deactivate)
  - Instructor analytics
  - Domain configuration for multi-tenancy

### 4. Course Service (Port 3003)
- **Purpose**: Course content management
- **Features**:
  - Course CRUD operations
  - Section & lesson management
  - Course publishing & archiving
  - Content organization
  - Course search & filtering

### 5. Payment Service (Port 3004)
- **Purpose**: Payment processing and financial transactions
- **Features**:
  - Payment gateway integration (Paymob, Stripe)
  - Transaction management
  - Commission calculation
  - Instructor payout requests
  - Balance tracking
  - Webhook handling

### 6. Tenant Service (Port 3006)
- **Purpose**: Multi-tenant configuration and isolation
- **Features**:
  - Tenant configuration management
  - Custom domain verification (DNS TXT records)
  - Branding & customization
  - Tenant status management

### 7. Email Service (Port 3007)
- **Purpose**: Centralized email sending
- **Features**:
  - ZeptoMail SMTP integration
  - Email templates (verification, password reset, receipts, etc.)
  - Template rendering
  - Email logging & error handling

### 8. UI Config Service (Port 3007)
- **Purpose**: Server-driven UI configuration
- **Features**:
  - Dynamic UI configuration
  - Feature flags
  - Theme customization
  - Tenant-specific UI settings

### 9. Notification Service (Port 3008)
- **Purpose**: Real-time notifications (Future implementation)
- **Features**: Placeholder for WebSocket/Push notifications

### 10. Progress Service (Port 3009)
- **Purpose**: Student enrollment and progress tracking
- **Features**:
  - Course enrollment management
  - Progress tracking
  - Completion certificates
  - Student analytics

## Prerequisites

Before running this project, ensure you have:

- **Node.js**: v20.x or higher
- **npm**: v10.x or higher
- **MongoDB**: v8.x or higher (or use Docker)
- **Docker** (optional but recommended): v24.x or higher
- **Docker Compose** (optional): v2.x or higher

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd elearning-sass-backend
   ```

2. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

## Configuration

### 1. Environment Variables

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

### 2. Required Configuration

Edit the `.env` file and update the following critical values:

#### Database Configuration
```env
MONGO_URI=mongodb://admin:password123@localhost:27017/elearning-saas?authSource=admin
MONGO_URI_PAYMENT=mongodb://admin:password123@localhost:27017/elearning-payments?authSource=admin
```

#### JWT Secrets (MUST CHANGE IN PRODUCTION)
```env
JWT_ACCESS_TOKEN_SECRET=your-super-secret-access-token-key-change-in-production
JWT_REFRESH_TOKEN_SECRET=your-super-secret-refresh-token-key-change-in-production
```

#### Email Configuration (ZeptoMail)
```env
EMAIL_SMTP_HOST=smtp.zeptomail.com
EMAIL_SMTP_PORT=587
EMAIL_SMTP_USER=your-zeptomail-smtp-username
EMAIL_SMTP_PASSWORD=your-zeptomail-smtp-password
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
EMAIL_FROM_NAME=E-Learning Platform
```

#### Payment Gateway Configuration

**Paymob (Egypt - Primary for MVP)**:
```env
PAYMOB_API_KEY=your-paymob-api-key
PAYMOB_INTEGRATION_ID=your-paymob-integration-id
PAYMOB_IFRAME_ID=your-paymob-iframe-id
PAYMOB_HMAC_SECRET=your-paymob-hmac-secret
```

**Stripe (International - Optional)**:
```env
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-stripe-webhook-secret
```

#### Domain Configuration
```env
PLATFORM_MAIN_DOMAIN=yourdomain.com
FRONTEND_URL=http://localhost:3001
```

### 3. Service Ports

The following ports are used by default:
- **API Gateway**: 3000
- **Auth Service**: 3001
- **Instructor Service**: 3002
- **Course Service**: 3003
- **Payment Service**: 3004
- **Tenant Service**: 3006
- **Email Service**: 3007
- **UI Config Service**: 3007
- **Notification Service**: 3008
- **Progress Service**: 3009
- **MongoDB**: 27017

## Running the Application

### Option 1: Using Docker (Recommended for Development)

1. **Start all services with Docker Compose**:
   ```bash
   cd backend
   docker-compose up -d
   ```

2. **View logs**:
   ```bash
   docker-compose logs -f
   ```

3. **Stop all services**:
   ```bash
   docker-compose down
   ```

### Option 2: Running Services Individually (for Development)

You need to run MongoDB first, then start the microservices.

#### 1. Start MongoDB

**Using Docker**:
```bash
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password123 \
  mongo:8
```

**Or install MongoDB locally** and start the service.

#### 2. Build the project:
```bash
npm run build
```

#### 3. Start services in separate terminals:

**Terminal 1 - API Gateway**:
```bash
npm run start:api-gateway
```

**Terminal 2 - Auth Service**:
```bash
npm run start:auth-service
```

**Terminal 3 - Instructor Service**:
```bash
npm run start:instructor-service
```

**Terminal 4 - Course Service**:
```bash
npm run start:course-service
```

**Terminal 5 - Tenant Service**:
```bash
npm run start:tenant-service
```

**Terminal 6 - UI Config Service**:
```bash
npm run start:ui-config-service
```

You can start additional services as needed (Payment, Email, Progress, etc.).

### Option 3: Run All Services with npm (Development)

You can use a process manager like `pm2` or `concurrently`:

**Using concurrently** (install first: `npm install -g concurrently`):
```bash
npm run start:dev
```

## Docker Setup

The project includes a `docker-compose.yml` file for easy orchestration.

### Services Included in Docker Compose:
- MongoDB
- Email Service
- Tenant Service
- Progress Service

### Custom Docker Commands:

**Rebuild and restart**:
```bash
docker-compose up -d --build
```

**View specific service logs**:
```bash
docker-compose logs -f email-service
```

**Stop and remove volumes**:
```bash
docker-compose down -v
```

## API Documentation

### Base URL
```
http://localhost:3000
```

### Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Key Endpoints

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login
- `POST /auth/refresh` - Refresh access token
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with token

#### Tenants (Instructors)
- `POST /tenants` - Create new tenant
- `GET /tenants/my` - Get current user's tenants
- `GET /tenants/:id` - Get tenant by ID
- `PATCH /tenants/:id` - Update tenant
- `GET /tenants/:slug` - Get tenant by slug

#### Courses
- `POST /courses` - Create course
- `GET /courses` - List courses (with filters)
- `GET /courses/:id` - Get course details
- `PATCH /courses/:id` - Update course
- `DELETE /courses/:id` - Delete course
- `POST /courses/:id/publish` - Publish course
- `POST /courses/:id/archive` - Archive course

#### Payments
- `POST /payments/checkout` - Initiate payment
- `GET /payments/transactions` - List transactions
- `GET /payments/balance` - Get instructor balance
- `POST /payments/payout-request` - Request payout

#### Admin
- `GET /admin/overview` - Platform overview stats
- `GET /admin/tenants` - List all tenants
- `PATCH /admin/tenants/:id/status` - Update tenant status
- `GET /admin/courses` - List all courses
- `GET /admin/payout-requests` - Manage payouts

## Development

### Project Scripts

```bash
# Development
npm run start:dev              # Start in watch mode
npm run start:debug            # Start in debug mode

# Building
npm run build                  # Build all services

# Linting & Formatting
npm run lint                   # Lint code
npm run format                 # Format code with Prettier

# Testing
npm run test                   # Run unit tests
npm run test:watch             # Run tests in watch mode
npm run test:cov               # Run tests with coverage
npm run test:e2e               # Run end-to-end tests
```

### Adding a New Microservice

1. **Generate service using NestJS CLI**:
   ```bash
   nest generate app <service-name>
   ```

2. **Update configuration files**:
   - Add service to `nest-cli.json`
   - Add environment variables to `.env.example`
   - Update `libs/config/src/config.service.ts`
   - Add service to `libs/messaging/src/messaging.module.ts`
   - Define message patterns in `libs/messaging/src/constants/message-patterns.constant.ts`

3. **Update API Gateway**:
   - Create module in `apps/api-gateway/src/modules/<service-name>`
   - Add routes and service communication logic

## Testing

### Running Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Writing Tests

- Place unit tests next to source files: `*.spec.ts`
- Place E2E tests in `test/` directory
- Use NestJS testing utilities and mocks

## Project Structure

```
elearning-sass-backend/
└── backend/
    ├── apps/                           # Microservices
    │   ├── api-gateway/                # API Gateway (Port 3000)
    │   ├── auth-service/               # Authentication (Port 3001)
    │   ├── course-service/             # Course management (Port 3003)
    │   ├── email-service/              # Email sending (Port 3007)
    │   ├── instructor-service/         # Instructor profiles (Port 3002)
    │   ├── notification-service/       # Notifications (Port 3008)
    │   ├── payment-service/            # Payments (Port 3004)
    │   ├── progress-service/           # Progress tracking (Port 3009)
    │   ├── tenant-service/             # Multi-tenancy (Port 3006)
    │   └── ui-config-service/          # UI configuration (Port 3007)
    │
    ├── libs/                           # Shared libraries
    │   ├── common/                     # Common utilities
    │   │   ├── decorators/             # Custom decorators
    │   │   ├── dto/                    # Data Transfer Objects
    │   │   ├── enums/                  # Enums
    │   │   ├── filters/                # Exception filters
    │   │   ├── guards/                 # Auth guards
    │   │   └── interfaces/             # TypeScript interfaces
    │   ├── config/                     # Configuration module
    │   ├── logger/                     # Logging module
    │   └── messaging/                  # Inter-service communication
    │       ├── constants/              # Service names & patterns
    │       └── messaging.module.ts     # TCP client setup
    │
    ├── docker-compose.yml              # Docker orchestration
    ├── nest-cli.json                   # NestJS CLI configuration
    ├── package.json                    # Dependencies & scripts
    ├── tsconfig.json                   # TypeScript configuration
    └── .env.example                    # Environment variables template
```

## Technology Stack

- **Framework**: NestJS v10.3
- **Language**: TypeScript v5.3
- **Database**: MongoDB v8 (with Mongoose ODM)
- **Authentication**: JWT (Passport)
- **Communication**: TCP (NestJS Microservices)
- **Validation**: class-validator, class-transformer
- **Email**: Nodemailer with ZeptoMail SMTP
- **Payment Gateways**: Paymob, Stripe
- **Security**: bcrypt, helmet, rate limiting
- **Testing**: Jest
- **Code Quality**: ESLint, Prettier

## Security Considerations

### Production Checklist

- [ ] Change all default secrets in `.env`
- [ ] Use strong, unique JWT secrets
- [ ] Enable HTTPS/TLS for all services
- [ ] Configure proper CORS origins
- [ ] Set up MongoDB authentication
- [ ] Enable rate limiting (configured by default)
- [ ] Implement token blacklisting/rotation
- [ ] Set up monitoring (Sentry, Datadog)
- [ ] Configure proper firewall rules
- [ ] Use environment-specific configurations
- [ ] Enable MongoDB replica sets for production
- [ ] Implement proper logging and audit trails
- [ ] Set up automated backups
- [ ] Configure DNS TXT verification for custom domains

## Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Run linting: `npm run lint`
5. Run tests: `npm test`
6. Submit a pull request

## Support

For issues, questions, or contributions, please refer to the project's issue tracker or contact the development team.

## License

[Specify your license here]

---

**Built with NestJS** | **Multi-tenant Architecture** | **Scalable Microservices**
