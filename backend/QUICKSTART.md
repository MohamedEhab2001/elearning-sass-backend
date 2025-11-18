# Quick Start Guide

Get the backend up and running in 5 minutes.

## Step 1: Install Dependencies

```bash
cd backend
npm install
```

## Step 2: Start MongoDB

Using Docker (recommended):
```bash
docker-compose up -d mongodb
```

Or use your local MongoDB installation and update `MONGO_URI` in `.env`.

## Step 3: Verify Environment

The `.env` file is already created with development defaults. You can modify it if needed.

## Step 4: Start Services

Open two terminal windows:

**Terminal 1 - Auth Service:**
```bash
npm run start:auth-service
```

**Terminal 2 - API Gateway:**
```bash
npm run start:api-gateway
```

## Step 5: Test the API

### Register a new user:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123",
    "role": "instructor",
    "name": "Test User"
  }'
```

You should receive a response with `accessToken`, `refreshToken`, and user details.

### Login:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

### Get current user (protected route):
```bash
# Replace YOUR_ACCESS_TOKEN with the token from register/login
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `docker-compose ps`
- Check `MONGO_URI` in `.env`

### Port Already in Use
- Change `API_GATEWAY_PORT` or `AUTH_SERVICE_PORT` in `.env`

### Module Not Found Error
- Run `npm install` again
- Try removing `node_modules` and `package-lock.json`, then `npm install`

## Next Steps

1. Explore the API endpoints in `README.md`
2. Check out the project structure
3. Start implementing additional microservices
4. Integrate with your Next.js frontend

## Development Tips

- Both services run in watch mode - changes auto-reload
- Check console logs for debugging
- MongoDB data persists in Docker volume
- Use Postman or Insomnia for easier API testing
