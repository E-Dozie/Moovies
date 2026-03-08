import { useState, useEffect } from 'react';
import Spinner from './Spinner';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  },
};

const MovieInfo = ({ movie }) => {
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movie.id}?append_to_response=credits`,
          API_OPTIONS
        );
        if (!response.ok) {
          throw new Error('Failed to fetch movie details');
        }
        const data = await response.json();
        setDetails(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    if (movie) {
      fetchMovieDetails();
    }
  }, [movie]);

  if (isLoading || !details) {
    return <Spinner />;
  }

  const { title, overview, genres, credits } = details;
  const director = credits.crew.find((person) => person.job === 'Director');
  const cast = credits.cast.slice(0, 10);

  return (
    <div className="text-white">
      <h2 className="text-4xl font-bold mb-4">{title}</h2>
      <p className="text-lg mb-4">{overview}</p>
      <div className="mb-4">
        <h3 className="text-2xl font-bold mb-2">Genre</h3>
        <ul className="flex gap-2">
          {genres.map((genre) => (
            <li key={genre.id} className="bg-gray-800 px-2 py-1 rounded-md">{genre.name}</li>
          ))}
        </ul>
      </div>
      <div className="mb-4">
        <h3 className="text-2xl font-bold mb-2">Director</h3>
        <p>{director ? director.name : 'N/A'}</p>
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-2">Cast</h3>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {cast.map((person) => (
            <li key={person.id} className="text-center">
              <img
                src={`https://image.tmdb.org/t/p/w200${person.profile_path}`}
                alt={person.name}
                className="rounded-md mb-2 mx-auto"
              />
              <p>{person.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MovieInfo;
