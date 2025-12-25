import React from 'react';
import { useGlobal } from '../context/GlobalContext';
import MovieCard from '../components/Moviecard';

const Favorites = () => {
  const { favorites } = useGlobal();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Your Favorites</h1>
      {favorites.length === 0 ? (
        <p className="opacity-60">You haven't added any favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {favorites.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
        </div>
      )}
    </div>
  );
};

export default Favorites;