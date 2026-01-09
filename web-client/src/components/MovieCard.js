import React, { useState, useEffect } from 'react';
import { favoritesService } from '../services/api';
import '../styles/MovieCard.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const MovieCard = ({ movie, onFavoriteChange, onClick }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkFavoriteStatus();
  }, [movie.id]);

  const checkFavoriteStatus = async () => {
    try {
      const result = await favoritesService.checkIsFavorite(movie.id.toString());
      setIsFavorite(result.isFavorite);
    } catch (error) {
      console.error('Error checking favorite status:', error);
    }
  };

  const toggleFavorite = async (e) => {
    e.stopPropagation();
    setLoading(true);

    try {
      if (isFavorite) {
        await favoritesService.removeFromFavorites(movie.id.toString());
        setIsFavorite(false);
      } else {
        await favoritesService.addToFavorites(movie.id.toString());
        setIsFavorite(true);
      }

      if (onFavoriteChange) {
        onFavoriteChange();
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      alert(error.response?.data?.message || 'Error updating favorites');
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick(movie);
    }
  };

  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="movie-card" onClick={handleCardClick}>
      <div className="movie-poster-container">
        <img
          src={posterUrl}
          alt={movie.title}
          className="movie-poster"
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={toggleFavorite}
            disabled={loading}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill={isFavorite ? '#e50914' : 'none'}
              stroke="white"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          <div className="movie-info">
            <h3 className="movie-title">{movie.title}</h3>
            <div className="movie-meta">
              <span className="movie-rating">
                ⭐ {movie.vote_average?.toFixed(1)}
              </span>
              <span className="movie-year">
                {movie.release_date?.split('-')[0]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;