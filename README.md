# PickleBall API

RESTful API for 3rd party integration with the PickleBall platform. Supports OAuth2 authentication and JSON data exchange.

## Features

- **OAuth2 Authentication** - Secure user authentication via OAuth2
- **JWT Token Authentication** - API access via JWT tokens
- **Shop API** - Products and orders management
- **Players API** - Player information and statistics
- **Tournaments API** - Tournament listings and registration
- **JSON Data Exchange** - All responses in JSON format

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and configure your environment variables:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
OAUTH_AUTH_URL=https://auth.example.com/oauth/authorize
OAUTH_TOKEN_URL=https://auth.example.com/oauth/token
OAUTH_CLIENT_ID=your-client-id
OAUTH_CLIENT_SECRET=your-client-secret
OAUTH_CALLBACK_URL=http://localhost:3001/auth/callback
API_CLIENT_ID=your-api-client-id
API_CLIENT_SECRET=your-api-client-secret
```

## Running the Server

```bash
npm start
```

The API will be available at `http://localhost:3001`

## API Documentation

### Base URL
```
http://localhost:3001
```

### Authentication

#### OAuth2 Flow
1. Redirect user to `/auth` for OAuth2 authorization
2. User is redirected back to `/auth/callback` with authorization code
3. Exchange code for access token
4. Use access token in Authorization header: `Bearer <token>`

#### API Token Generation
For 3rd party integration, generate an API token:

```bash
POST /api/token
Content-Type: application/json

{
  "client_id": "your-api-client-id",
  "client_secret": "your-api-client-secret"
}
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 86400
}
```

### Endpoints

#### Authentication
- `GET /auth` - OAuth2 authorization endpoint
- `GET /auth/callback` - OAuth2 callback endpoint
- `POST /api/token` - Generate API token for 3rd party integration

#### Shop API
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/orders` - Create order (requires authentication)
- `GET /api/orders` - Get user orders (requires authentication)

#### Players API
- `GET /api/players` - Get all players
- `GET /api/players/:id` - Get player by ID
- `GET /api/players/:id/stats` - Get player statistics (requires authentication)

#### Tournaments API
- `GET /api/tournaments` - Get all tournaments
- `GET /api/tournaments/:id` - Get tournament by ID
- `GET /api/tournaments/:id/participants` - Get tournament participants (requires authentication)
- `POST /api/tournaments/:id/register` - Register for tournament (requires authentication)

#### Documentation
- `GET /api` - API documentation
- `GET /health` - Health check endpoint

## Example Requests

### Get all products
```bash
curl http://localhost:3001/api/products
```

### Get player by ID
```bash
curl http://localhost:3001/api/players/1
```

### Create order (with authentication)
```bash
curl -X POST http://localhost:3001/api/orders \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"id": 1, "quantity": 2}],
    "shippingInfo": {"fullName": "John Doe", "address": "123 Main St"},
    "paymentInfo": {"cardNumber": "4242424242424242"},
    "total": 179.98
  }'
```

### Register for tournament (with authentication)
```bash
curl -X POST http://localhost:3001/api/tournaments/1/register \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{"division": "singles"}'
```

## Response Format

All API responses use JSON format:

```json
{
  "data": { ... },
  "error": null
}
```

Error responses:
```json
{
  "error": "Error message"
}
```

## Security

- OAuth2 for user authentication
- JWT tokens for API access
- CORS enabled for cross-origin requests
- Environment variables for sensitive configuration

## Development

The API is currently in development mode with sample data. In production:

- Connect to a real database (PostgreSQL, MongoDB, etc.)
- Implement proper user authentication
- Add rate limiting
- Implement proper error handling
- Add logging and monitoring

## License

ISC
