import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import { favoritesService } from '../services/api';
import '../styles/Favorites.css';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await favoritesService.getFavorites();
      setFavorites(data.favorites || []);
    } catch (err) {
      console.error('Error fetching favorites:', err);
      setError('Failed to load favorites. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteChange = () => {
    // Refresh the favorites list when a movie is removed
    fetchFavorites();
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading your favorites...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="favorites-container">
        <div className="favorites-header">
          <h1 className="favorites-title">My List</h1>
          <p className="favorites-count">
            {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'}
          </p>
        </div>

        {error && (
          <div className="error-message">
            {error}
            <button onClick={fetchFavorites} className="btn btn-secondary">
              Try Again
            </button>
          </div>
        )}

        {!error && favorites.length === 0 ? (
          <div className="empty-state">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <h2>Your list is empty</h2>
            <p>Add movies to your list by clicking the heart icon on any movie.</p>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onFavoriteChange={handleFavoriteChange}
                onClick={setSelectedMovie}
              />
            ))}
          </div>
        )}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onFavoriteChange={handleFavoriteChange}
        />
      )}
    </>
  );
};

export default Favorites;