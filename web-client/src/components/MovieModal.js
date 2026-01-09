import React, { useState, useEffect } from 'react';
import { favoritesService, movieService } from '../services/api';
import '../styles/MovieModal.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

const MovieModal = ({ movie, onClose, onFavoriteChange }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [movieDetails, setMovieDetails] = useState(movie);

  useEffect(() => {
    checkFavoriteStatus();
    fetchMovieDetails();
  }, [movie.id]);

  const checkFavoriteStatus = async () => {
    try {
      const result = await favoritesService.checkIsFavorite(movie.id.toString());
      setIsFavorite(result.isFavorite);
    } catch (error) {
      console.error('Error checking favorite status:', error);
    }
  };

  const fetchMovieDetails = async () => {
    try {
      const details = await movieService.getMovieDetails(movie.id);
      setMovieDetails(details);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    }
  };

  const toggleFavorite = async () => {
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
    } finally {
      setLoading(false);
    }
  };

  const backdropUrl = movieDetails.backdrop_path
    ? `${IMAGE_BASE_URL}${movieDetails.backdrop_path}`
    : `${IMAGE_BASE_URL}${movieDetails.poster_path}`;

  const formatRuntime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatMoney = (amount) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-hero" style={{ backgroundImage: `url(${backdropUrl})` }}>
          <div className="modal-hero-overlay">
            <div className="modal-hero-content">
              <h1 className="modal-title">{movieDetails.title}</h1>
              {movieDetails.tagline && (
                <p className="modal-tagline">"{movieDetails.tagline}"</p>
              )}
              <div className="modal-meta">
                <span className="modal-rating">⭐ {movieDetails.vote_average?.toFixed(1)}</span>
                <span className="modal-year">{movieDetails.release_date?.split('-')[0]}</span>
                <span className="modal-runtime">{formatRuntime(movieDetails.runtime)}</span>
              </div>
              <button
                className={`modal-favorite-btn ${isFavorite ? 'active' : ''}`}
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
                <span>{isFavorite ? 'Remove from My List' : 'Add to My List'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3 className="modal-section-title">Overview</h3>
            <p className="modal-overview">{movieDetails.overview || 'No overview available.'}</p>
          </div>

          {movieDetails.genres && movieDetails.genres.length > 0 && (
            <div className="modal-section">
              <h3 className="modal-section-title">Genres</h3>
              <div className="modal-genres">
                {movieDetails.genres.map((genre) => (
                  <span key={genre.id} className="modal-genre-tag">
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-info-grid">
            <div className="modal-info-item">
              <span className="modal-info-label">Status</span>
              <span className="modal-info-value">{movieDetails.status || 'N/A'}</span>
            </div>
            <div className="modal-info-item">
              <span className="modal-info-label">Original Language</span>
              <span className="modal-info-value">
                {movieDetails.original_language?.toUpperCase() || 'N/A'}
              </span>
            </div>
            <div className="modal-info-item">
              <span className="modal-info-label">Budget</span>
              <span className="modal-info-value">{formatMoney(movieDetails.budget)}</span>
            </div>
            <div className="modal-info-item">
              <span className="modal-info-label">Revenue</span>
              <span className="modal-info-value">{formatMoney(movieDetails.revenue)}</span>
            </div>
          </div>

          {movieDetails.production_companies && movieDetails.production_companies.length > 0 && (
            <div className="modal-section">
              <h3 className="modal-section-title">Production Companies</h3>
              <div className="modal-companies">
                {movieDetails.production_companies.slice(0, 5).map((company) => (
                  <span key={company.id} className="modal-company">
                    {company.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieModal;