require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (for simplicity - in real apps, use MongoDB or PostgreSQL)
const users = [];
const favorites = {}; // { userId: [movieIds] }

// JWT Secret (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// TMDB API Configuration
const TMDB_API_KEY = process.env.TMDB_API_KEY || ''; // You'll need to get this
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

// ============================================
// AUTHENTICATION MIDDLEWARE
// ============================================
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// ============================================
// AUTH ROUTES
// ============================================

// Register new user
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email || u.username === username);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.push(newUser);
    favorites[newUser.id] = []; // Initialize empty favorites

    // Generate token
    const token = jwt.sign(
      { id: newUser.id, username: newUser.username, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login user
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req, res) => {
  res.json({
    user: {
      id: req.user.id,
      username: req.user.username,
      email: req.user.email
    }
  });
});

// ============================================
// MOVIE ROUTES (using TMDB API)
// ============================================

// Search movies
app.get('/api/movies/search', authenticateToken, async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: {
        api_key: TMDB_API_KEY,
        query: query,
        page: 1
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ message: 'Error searching movies' });
  }
});

// Get popular movies
app.get('/api/movies/popular', authenticateToken, async (req, res) => {
  try {
    const { page = 1 } = req.query;

    const response = await axios.get(`${TMDB_BASE_URL}/movie/popular`, {
      params: {
        api_key: TMDB_API_KEY,
        page: page
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Popular movies error:', error.message);
    res.status(500).json({ message: 'Error fetching popular movies' });
  }
});

// Get trending movies
app.get('/api/movies/trending', authenticateToken, async (req, res) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/trending/movie/week`, {
      params: {
        api_key: TMDB_API_KEY
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Trending movies error:', error.message);
    res.status(500).json({ message: 'Error fetching trending movies' });
  }
});

// Get movie details
app.get('/api/movies/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}`, {
      params: {
        api_key: TMDB_API_KEY
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Movie details error:', error.message);
    res.status(500).json({ message: 'Error fetching movie details' });
  }
});

// ============================================
// FAVORITES ROUTES
// ============================================

// Get user's favorites
app.get('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const userFavorites = favorites[userId] || [];

    // Fetch full movie details for each favorite
    const moviePromises = userFavorites.map(movieId =>
      axios.get(`${TMDB_BASE_URL}/movie/${movieId}`, {
        params: { api_key: TMDB_API_KEY }
      }).catch(err => null) // Return null if movie fetch fails
    );

    const movieResponses = await Promise.all(moviePromises);
    const movies = movieResponses
      .filter(response => response !== null)
      .map(response => response.data);

    res.json({
      favorites: movies,
      count: movies.length
    });
  } catch (error) {
    console.error('Get favorites error:', error.message);
    res.status(500).json({ message: 'Error fetching favorites' });
  }
});

// Add movie to favorites
app.post('/api/favorites/:movieId', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { movieId } = req.params;

    if (!favorites[userId]) {
      favorites[userId] = [];
    }

    // Check if already in favorites
    if (favorites[userId].includes(movieId)) {
      return res.status(400).json({ message: 'Movie already in favorites' });
    }

    favorites[userId].push(movieId);

    res.json({
      message: 'Movie added to favorites',
      movieId: movieId
    });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ message: 'Error adding to favorites' });
  }
});

// Remove movie from favorites
app.delete('/api/favorites/:movieId', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { movieId } = req.params;

    if (!favorites[userId]) {
      return res.status(404).json({ message: 'No favorites found' });
    }

    const index = favorites[userId].indexOf(movieId);
    if (index === -1) {
      return res.status(404).json({ message: 'Movie not in favorites' });
    }

    favorites[userId].splice(index, 1);

    res.json({
      message: 'Movie removed from favorites',
      movieId: movieId
    });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ message: 'Error removing from favorites' });
  }
});

// Check if movie is in favorites
app.get('/api/favorites/check/:movieId', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { movieId } = req.params;

    const isFavorite = favorites[userId] && favorites[userId].includes(movieId);

    res.json({ isFavorite });
  } catch (error) {
    console.error('Check favorite error:', error);
    res.status(500).json({ message: 'Error checking favorite status' });
  }
});

// ============================================
// SERVER START
// ============================================
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Make sure to set your TMDB_API_KEY in .env file`);
});