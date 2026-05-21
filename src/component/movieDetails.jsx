import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './movie.css';

const API_KEY = '85fb8aa';

// Manual map of IMDb IDs to YouTube embed URLs for trailers
const trailerUrls = {
  'tt4154796': 'https://www.youtube.com/embed/6ZfuNTqbHE8', // Avengers: Endgame
  'tt7286456': 'https://www.youtube.com/embed/zAGVQLHvwOY', // Joker
  'tt0816692': 'https://www.youtube.com/embed/zSWdZVtXT7E', // Interstellar
  'tt1375666': 'https://www.youtube.com/embed/YoHD9XEInc0', // Inception
  'tt1877830': 'https://www.youtube.com/embed/mqqft2x_Aa4', // The Batman
  'tt4154756': 'https://www.youtube.com/embed/6ZfuNTqbHE8', // Avengers: Infinity War

};

const MovieDetails = () => {
  // get the imdbID from URL param
  const { id } = useParams(); 
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
        );
        if (response.data.Response === 'True') {
          const movieData = response.data;
          movieData.TrailerUrl = trailerUrls[movieData.imdbID] || null;
          setMovie(movieData);
          setError('');
        } else {
          setMovie(null);
          setError('Movie not found');
        }
      } catch (err) {
        setMovie(null);
        setError('Error loading movie details');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  useEffect(() => {
    if (movie?.Title) {
      document.title = `${movie.Title} | Movie Details`;
    }
  }, [movie]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  if (error) return <p className="error">{error}</p>;
  if (!movie) return null;

  return (
    <div className="details-page">
      <Link to="/Services" className="back-link">← Back to Search</Link>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'} alt={movie.Title} />
      <p><strong>Year:</strong> {movie.Year}</p>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Director:</strong> {movie.Director}</p>
      <p><strong>Actors:</strong> {movie.Actors}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>

      {movie.TrailerUrl && (
        <div className="movie-trailer">
          <h3>Trailer</h3>
          <iframe
            width="560"
            height="315"
            src={movie.TrailerUrl}
            title={`${movie.Title} Trailer`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
};

export default MovieDetails;


