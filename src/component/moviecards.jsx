import React from 'react';
import { Link } from 'react-router-dom';
import './movie.css';

const MovieCard = ({ movie }) => {
  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="movie-card-link"
      aria-label={`View details about ${movie.Title}`}
    >
      <div className="movie-card">
       <h3 style={{ fontSize: '15px' }}>{movie.Title || 'Untitled Movie'}</h3>
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'}
          alt={movie.Title}
        />
        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Type:</strong> {movie.Type}</p>
        {movie.imdbRating && (
          <p><strong>IMDb:</strong> ⭐ {movie.imdbRating}</p>
        )}
      </div>
    </Link>
  );
};

export default MovieCard;

