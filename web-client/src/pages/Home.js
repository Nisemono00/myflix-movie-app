import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import { movieService } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    fetchMovies();
  }, []);

  // Auto-rotate hero every 5 seconds
  useEffect(() => {
    if (trendingMovies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => 
        prevIndex === trendingMovies.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [trendingMovies]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const [popularData, trendingData] = await Promise.all([
        movieService.getPopularMovies(),
        movieService.getTrendingMovies(),
      ]);

      setPopularMovies(popularData.results || []);
      setTrendingMovies(trendingData.results || []);
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError('Failed to load movies. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrevHero = () => {
    setCurrentHeroIndex((prevIndex) => 
      prevIndex === 0 ? trendingMovies.length - 1 : prevIndex - 1
    );
  };

  const handleNextHero = () => {
    setCurrentHeroIndex((prevIndex) => 
      prevIndex === trendingMovies.length - 1 ? 0 : prevIndex + 1
    );
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading movies...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button onClick={fetchMovies} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="home-container">
        {/* Hero Section with Carousel */}
        {trendingMovies.length > 0 && (
          <div
            className="hero-section"
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/original${trendingMovies[currentHeroIndex].backdrop_path})`,
            }}
          >
            <div className="hero-overlay">
              {/* Previous Arrow */}
              <button className="hero-nav-btn hero-nav-prev" onClick={handlePrevHero}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>

              {/* Next Arrow */}
              <button className="hero-nav-btn hero-nav-next" onClick={handleNextHero}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>

              <div className="hero-content">
                <h1 className="hero-title">{trendingMovies[currentHeroIndex].title}</h1>
                <p className="hero-overview">{trendingMovies[currentHeroIndex].overview}</p>
                <div className="hero-meta">
                  <span className="hero-rating">
                    ⭐ {trendingMovies[currentHeroIndex].vote_average?.toFixed(1)}
                  </span>
                  <span className="hero-year">
                    {trendingMovies[currentHeroIndex].release_date?.split('-')[0]}
                  </span>
                </div>
                <div className="hero-actions">
                  <button 
                    className="hero-btn hero-btn-play"
                    onClick={() => setSelectedMovie(trendingMovies[currentHeroIndex])}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <span>More Info</span>
                  </button>
                </div>
              </div>

              {/* Carousel Indicators */}
              <div className="hero-indicators">
                {trendingMovies.slice(0, 5).map((_, index) => (
                  <button
                    key={index}
                    className={`hero-indicator ${index === currentHeroIndex ? 'active' : ''}`}
                    onClick={() => setCurrentHeroIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Trending Movies Section */}
        <div className="movies-section">
          <h2 className="section-title">Trending Now</h2>
          <div className="movies-grid">
            {trendingMovies.slice(0, 10).map((movie) => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onFavoriteChange={fetchMovies}
                onClick={setSelectedMovie}
              />
            ))}
          </div>
        </div>

        {/* Popular Movies Section */}
        <div className="movies-section">
          <h2 className="section-title">Popular Movies</h2>
          <div className="movies-grid">
            {popularMovies.slice(0, 18).map((movie) => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onFavoriteChange={fetchMovies}
                onClick={setSelectedMovie}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onFavoriteChange={fetchMovies}
        />
      )}
    </>
  );
};

export default Home;