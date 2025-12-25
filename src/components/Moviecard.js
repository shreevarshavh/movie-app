import React from 'react';
import { Link } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';

const MovieCard = ({ movie }) => {
  const { toggleFavorite, favorites } = useGlobal();
  const isFavorite = favorites.some(fav => fav.imdbID === movie.imdbID);

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`}>
        <img 
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'} 
          alt={movie.Title} 
          className="movie-poster"
        />
      </Link>
      <div className="card-content">
        <div className="card-header">
          <h3 className="movie-title">{movie.Title}</h3>
          <button className="heart-btn" onClick={() => toggleFavorite(movie)}>
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
        <p className="movie-year">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;