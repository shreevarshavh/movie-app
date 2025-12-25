import React, { useState, useEffect } from 'react';
import MovieCard from '../components/Moviecard';

const Home = () => {
  const [query, setQuery] = useState('Batman');
  const [movies, setMovies] = useState([]);
  const API_KEY = 'YOUR_OMDB_KEY'; // Get yours at omdbapi.com

  useEffect(() => {
    const fetchMovies = async () => {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      const data = await res.json();
      if (data.Search) setMovies(data.Search);
    };

    const debounceTimer = setTimeout(fetchMovies, 500);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  return (
    <div className="container">
      <input 
        type="text" 
        className="search-input" 
        placeholder="Search for movies..." 
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;