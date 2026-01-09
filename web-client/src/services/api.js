import axios from 'axios';

// Base URL for API requests
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Authentication Services
export const authService = {
  register: async (username, email, password) => {
    const response = await api.post('/auth/register', {
      username,
      email,
      password,
    });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken: () => {
    return localStorage.getItem('token');
  },
};

// Movie Services
export const movieService = {
  searchMovies: async (query) => {
    const response = await api.get('/movies/search', {
      params: { query },
    });
    return response.data;
  },

  getPopularMovies: async (page = 1) => {
    const response = await api.get('/movies/popular', {
      params: { page },
    });
    return response.data;
  },

  getTrendingMovies: async () => {
    const response = await api.get('/movies/trending');
    return response.data;
  },

  getMovieDetails: async (id) => {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  },
};

// Favorites Services
export const favoritesService = {
  getFavorites: async () => {
    const response = await api.get('/favorites');
    return response.data;
  },

  addToFavorites: async (movieId) => {
    const response = await api.post(`/favorites/${movieId}`);
    return response.data;
  },

  removeFromFavorites: async (movieId) => {
    const response = await api.delete(`/favorites/${movieId}`);
    return response.data;
  },

  checkIsFavorite: async (movieId) => {
    const response = await api.get(`/favorites/check/${movieId}`);
    return response.data;
  },
};

export default api;