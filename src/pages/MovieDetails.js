import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const API_KEY = 'YOUR_OMDB_KEY'; // Replace with your key

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&plot=full&apikey=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <div className="p-10 text-center">Loading details...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto flex flex-col md:flex-row gap-10">
      <img src={movie.Poster} alt={movie.Title} className="rounded-xl shadow-2xl h-[500px] object-cover" />
      <div>
        <h1 className="text-4xl font-bold mb-4">{movie.Title}</h1>
        <div className="flex gap-3 mb-4 text-sm opacity-70">
          <span>{movie.Runtime}</span> • <span>{movie.Genre}</span> • <span>{movie.Year}</span>
        </div>
        <p className="text-lg leading-relaxed mb-6">{movie.Plot}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p className="mt-2 text-yellow-500 font-bold">⭐ {movie.imdbRating} / 10</p>
      </div>
    </div>
  );
};

export default MovieDetails;