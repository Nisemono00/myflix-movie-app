import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import { movieService } from '../services/api';
import '../styles/Search.css';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchQuery.trim()) {
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const data = await movieService.searchMovies(searchQuery);
      setMovies(data.results || []);
    } catch (err) {
      console.error('Error searching movies:', err);
      setError('Failed to search movies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
    if (!e.target.value.trim()) {
      setMovies([]);
      setHasSearched(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="search-container">
        <div className="search-header">
          <h1 className="search-title">Search Movies</h1>
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="Search for movies..."
                value={searchQuery}
                onChange={handleInputChange}
              />
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? (
                  <div className="search-spinner"></div>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Searching movies...</p>
          </div>
        ) : hasSearched && movies.length === 0 ? (
          <div className="empty-state">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <h2>No results found</h2>
            <p>Try searching with different keywords</p>
          </div>
        ) : movies.length > 0 ? (
          <>
            <div className="search-results-header">
              <p className="search-results-count">
                Found {movies.length} {movies.length === 1 ? 'result' : 'results'} for "{searchQuery}"
              </p>
            </div>
            <div className="search-results-grid">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} onClick={setSelectedMovie} />
              ))}
            </div>
          </>
        ) : (
          <div className="search-placeholder">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <h2>Start searching</h2>
            <p>Enter a movie title to find what you're looking for</p>
          </div>
        )}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
};

export default Search;