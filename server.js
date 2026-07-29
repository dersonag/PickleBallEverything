const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const passport = require('passport');
const OAuth2Strategy = require('passport-oauth2');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// OAuth2 Strategy Configuration
passport.use('oauth2', new OAuth2Strategy({
    authorizationURL: process.env.OAUTH_AUTH_URL || 'https://auth.example.com/oauth/authorize',
    tokenURL: process.env.OAUTH_TOKEN_URL || 'https://auth.example.com/oauth/token',
    clientID: process.env.OAUTH_CLIENT_ID || 'your-client-id',
    clientSecret: process.env.OAUTH_CLIENT_SECRET || 'your-client-secret',
    callbackURL: process.env.OAUTH_CALLBACK_URL || 'http://localhost:3001/auth/callback'
  },
  function(accessToken, refreshToken, profile, done) {
    // In production, you would fetch user info from your database
    const user = {
      id: profile.id || '123',
      name: profile.displayName || 'User',
      email: profile.emails?.[0]?.value || 'user@example.com'
    };
    return done(null, user);
  }
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

app.use(passport.initialize());

// JWT Authentication Middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(403).json({ error: 'Invalid or expired token' });
      }
      req.user = user;
      next();
    });
  } else {
    res.status(401).json({ error: 'Authorization header required' });
  }
};

// OAuth2 Routes
app.get('/auth', passport.authenticate('oauth2'));

app.get('/auth/callback', 
  passport.authenticate('oauth2', { failureRedirect: '/login' }),
  (req, res) => {
    const token = jwt.sign({ id: req.user.id, email: req.user.email }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: req.user });
  }
);

// Generate API Token for 3rd party integration
app.post('/api/token', (req, res) => {
  const { client_id, client_secret } = req.body;
  
  // In production, validate client credentials against database
  if (client_id === process.env.API_CLIENT_ID && client_secret === process.env.API_CLIENT_SECRET) {
    const token = jwt.sign({ type: 'api_client' }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ access_token: token, token_type: 'Bearer', expires_in: 86400 });
  } else {
    res.status(401).json({ error: 'Invalid client credentials' });
  }
});

// ==================== SHOP API ENDPOINTS ====================

// Get all products
app.get('/api/products', (req, res) => {
  const products = [
    { id: 1, name: 'Pickleball Paddle Pro', price: 89.99, category: 'paddles', image: '🏓' },
    { id: 2, name: 'Performance Balls (3-pack)', price: 12.99, category: 'balls', image: '🏐' },
    { id: 3, name: 'Court Shoes Elite', price: 129.99, category: 'footwear', image: '👟' },
    { id: 4, name: 'Player Jersey', price: 34.99, category: 'apparel', image: '👕' },
    { id: 5, name: 'Tournament Bag', price: 59.99, category: 'accessories', image: '🎒' },
    { id: 6, name: 'Water Bottle Pro', price: 19.99, category: 'accessories', image: '💧' }
  ];
  res.json(products);
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
  const products = [
    { id: 1, name: 'Pickleball Paddle Pro', price: 89.99, category: 'paddles', image: '🏓' },
    { id: 2, name: 'Performance Balls (3-pack)', price: 12.99, category: 'balls', image: '🏐' },
    { id: 3, name: 'Court Shoes Elite', price: 129.99, category: 'footwear', image: '👟' },
    { id: 4, name: 'Player Jersey', price: 34.99, category: 'apparel', image: '👕' },
    { id: 5, name: 'Tournament Bag', price: 59.99, category: 'accessories', image: '🎒' },
    { id: 6, name: 'Water Bottle Pro', price: 19.99, category: 'accessories', image: '💧' }
  ];
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Create order (requires authentication)
app.post('/api/orders', authenticateJWT, (req, res) => {
  const { items, shippingInfo, paymentInfo, total } = req.body;
  
  const order = {
    id: Date.now(),
    userId: req.user.id,
    items,
    shippingInfo,
    paymentInfo,
    total,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  
  res.status(201).json(order);
});

// Get orders for user (requires authentication)
app.get('/api/orders', authenticateJWT, (req, res) => {
  // In production, fetch from database
  res.json([]);
});

// ==================== PLAYERS API ENDPOINTS ====================

// Get all players
app.get('/api/players', (req, res) => {
  const players = [
    { id: 1, name: "John Smith", location: "New York", skill: "4.5", winRate: 72, tournaments: 25, ranking: 1 },
    { id: 2, name: "Sarah Johnson", location: "Los Angeles", skill: "4.5", winRate: 70, tournaments: 22, ranking: 2 },
    { id: 3, name: "Mike Davis", location: "Chicago", skill: "4.0", winRate: 68, tournaments: 20, ranking: 3 },
    { id: 4, name: "Emily Chen", location: "San Francisco", skill: "4.0", winRate: 65, tournaments: 18, ranking: 4 },
    { id: 5, name: "Robert Wilson", location: "Houston", skill: "3.5", winRate: 62, tournaments: 15, ranking: 5 },
    { id: 6, name: "David Brown", location: "Los Angeles", skill: "3.5", winRate: 65, tournaments: 18, ranking: 6 },
    { id: 7, name: "Anna Martinez", location: "Chicago", skill: "3.5", winRate: 62, tournaments: 15, ranking: 7 },
    { id: 8, name: "Tom Wilson", location: "Miami", skill: "3.5", winRate: 60, tournaments: 12, ranking: 8 }
  ];
  res.json(players);
});

// Get player by ID
app.get('/api/players/:id', (req, res) => {
  const players = [
    { id: 1, name: "John Smith", location: "New York", skill: "4.5", winRate: 72, tournaments: 25, ranking: 1 },
    { id: 2, name: "Sarah Johnson", location: "Los Angeles", skill: "4.5", winRate: 70, tournaments: 22, ranking: 2 },
    { id: 3, name: "Mike Davis", location: "Chicago", skill: "4.0", winRate: 68, tournaments: 20, ranking: 3 },
    { id: 4, name: "Emily Chen", location: "San Francisco", skill: "4.0", winRate: 65, tournaments: 18, ranking: 4 },
    { id: 5, name: "Robert Wilson", location: "Houston", skill: "3.5", winRate: 62, tournaments: 15, ranking: 5 },
    { id: 6, name: "David Brown", location: "Los Angeles", skill: "3.5", winRate: 65, tournaments: 18, ranking: 6 },
    { id: 7, name: "Anna Martinez", location: "Chicago", skill: "3.5", winRate: 62, tournaments: 15, ranking: 7 },
    { id: 8, name: "Tom Wilson", location: "Miami", skill: "3.5", winRate: 60, tournaments: 12, ranking: 8 }
  ];
  const player = players.find(p => p.id === parseInt(req.params.id));
  if (player) {
    res.json(player);
  } else {
    res.status(404).json({ error: 'Player not found' });
  }
});

// Get player stats (requires authentication)
app.get('/api/players/:id/stats', authenticateJWT, (req, res) => {
  const stats = {
    matches: 45,
    wins: 30,
    losses: 15,
    winRate: 66.7
  };
  res.json(stats);
});

// ==================== TOURNAMENTS API ENDPOINTS ====================

// Get all tournaments
app.get('/api/tournaments', (req, res) => {
  const tournaments = [
    { id: 1, name: "Summer Championship 2024", date: "2024-08-15", location: "Central Park, NY", type: "singles", skill: "4.0+", prize: "$5,000", registered: 32, maxPlayers: 64 },
    { id: 2, name: "City Open Doubles", date: "2024-08-22", location: "Venice Beach, CA", type: "doubles", skill: "3.5+", prize: "$3,000", registered: 24, maxPlayers: 48 },
    { id: 3, name: "Regional Cup", date: "2024-09-05", location: "Grant Park, IL", type: "mixed", skill: "3.0+", prize: "$2,500", registered: 40, maxPlayers: 80 },
    { id: 4, name: "Pro Qualifier", date: "2024-09-12", location: "Miami Beach, FL", type: "singles", skill: "4.5+", prize: "$10,000", registered: 16, maxPlayers: 32 },
    { id: 5, name: "Fall Classic", date: "2024-10-01", location: "Golden Gate Park, CA", type: "doubles", skill: "3.0+", prize: "$2,000", registered: 28, maxPlayers: 56 },
    { id: 6, name: "National Championship", date: "2024-10-15", location: "Asheville, NC", type: "singles", skill: "5.0", prize: "$25,000", registered: 8, maxPlayers: 16 }
  ];
  res.json(tournaments);
});

// Get tournament by ID
app.get('/api/tournaments/:id', (req, res) => {
  const tournaments = [
    { id: 1, name: "Summer Championship 2024", date: "2024-08-15", location: "Central Park, NY", type: "singles", skill: "4.0+", prize: "$5,000", registered: 32, maxPlayers: 64 },
    { id: 2, name: "City Open Doubles", date: "2024-08-22", location: "Venice Beach, CA", type: "doubles", skill: "3.5+", prize: "$3,000", registered: 24, maxPlayers: 48 },
    { id: 3, name: "Regional Cup", date: "2024-09-05", location: "Grant Park, IL", type: "mixed", skill: "3.0+", prize: "$2,500", registered: 40, maxPlayers: 80 },
    { id: 4, name: "Pro Qualifier", date: "2024-09-12", location: "Miami Beach, FL", type: "singles", skill: "4.5+", prize: "$10,000", registered: 16, maxPlayers: 32 },
    { id: 5, name: "Fall Classic", date: "2024-10-01", location: "Golden Gate Park, CA", type: "doubles", skill: "3.0+", prize: "$2,000", registered: 28, maxPlayers: 56 },
    { id: 6, name: "National Championship", date: "2024-10-15", location: "Asheville, NC", type: "singles", skill: "5.0", prize: "$25,000", registered: 8, maxPlayers: 16 }
  ];
  const tournament = tournaments.find(t => t.id === parseInt(req.params.id));
  if (tournament) {
    res.json(tournament);
  } else {
    res.status(404).json({ error: 'Tournament not found' });
  }
});

// Get tournament participants (requires authentication)
app.get('/api/tournaments/:id/participants', authenticateJWT, (req, res) => {
  const participants = [
    { id: 1, userId: 1, userName: "John Smith", userSkill: "4.5", userLocation: "New York", userGender: "male", division: "singles" },
    { id: 2, userId: 2, userName: "Sarah Johnson", userSkill: "4.5", userLocation: "Los Angeles", userGender: "female", division: "singles" },
    { id: 3, userId: 3, userName: "Mike Davis", userSkill: "4.0", userLocation: "Chicago", userGender: "male", division: "singles" }
  ];
  res.json(participants);
});

// Register for tournament (requires authentication)
app.post('/api/tournaments/:id/register', authenticateJWT, (req, res) => {
  const { division } = req.body;
  const tournamentId = parseInt(req.params.id);
  
  const registration = {
    id: Date.now(),
    userId: req.user.id,
    userName: req.user.name,
    userSkill: req.user.skill || "3.0",
    userLocation: req.user.location || "Unknown",
    userGender: req.user.gender || "other",
    tournamentId,
    division: division || "singles",
    registeredAt: new Date().toISOString()
  };
  
  res.status(201).json(registration);
});

// ==================== API DOCUMENTATION ====================

app.get('/api', (req, res) => {
  res.json({
    message: 'PickleBall API v1.0',
    endpoints: {
      authentication: {
        'POST /api/token': 'Generate API token for 3rd party integration',
        'GET /auth': 'OAuth2 authorization endpoint',
        'GET /auth/callback': 'OAuth2 callback endpoint'
      },
      shop: {
        'GET /api/products': 'Get all products',
        'GET /api/products/:id': 'Get product by ID',
        'POST /api/orders': 'Create order (requires auth)',
        'GET /api/orders': 'Get user orders (requires auth)'
      },
      players: {
        'GET /api/players': 'Get all players',
        'GET /api/players/:id': 'Get player by ID',
        'GET /api/players/:id/stats': 'Get player stats (requires auth)'
      },
      tournaments: {
        'GET /api/tournaments': 'Get all tournaments',
        'GET /api/tournaments/:id': 'Get tournament by ID',
        'GET /api/tournaments/:id/participants': 'Get tournament participants (requires auth)',
        'POST /api/tournaments/:id/register': 'Register for tournament (requires auth)'
      }
    },
    authentication: {
      oauth2: 'OAuth2 for user authentication',
      jwt: 'JWT tokens for API access',
      headers: {
        Authorization: 'Bearer <token>'
      }
    },
    data_format: 'JSON'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`PickleBall API server running on port ${PORT}`);
  console.log(`API documentation available at http://localhost:${PORT}/api`);
});
