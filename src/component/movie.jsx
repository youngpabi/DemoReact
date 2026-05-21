import React, { useState, useEffect } from 'react';
import axios from 'axios';                                                                                                                                                                                                                                                                                                                                                                                                                 
import MovieCard from './moviecards';
import './movie.css';

const API_KEY = '85fb8aa';

const TRENDING_IDS = [
  'tt4154796', 'tt7286456', 'tt0816692', 'tt1375666', 'tt1877830', 'tt4154756',
  'tt0120737', 'tt0133093', 'tt0109830', 'tt0110912', 'tt0167260', 'tt0111161',
  'tt0468569', 'tt0137523', 'tt0407887', 'tt0993846', 'tt0102926', 'tt0088763',
  'tt0082971', 'tt0068646', 'tt0114369', 'tt0133093', 'tt0234215', 'tt1345836',
  'tt0120815', 'tt0118799', 'tt0110912', 'tt0167260', 'tt0137523', 'tt0944947',
  'tt4154664', 'tt0108052', 'tt1375666', 'tt6751668', 'tt0469494', 'tt2283362',
  'tt3896198', 'tt2527338', 'tt0482571'
];

const TrendingMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        const requests = TRENDING_IDS.map(id =>
          axios.get(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
        );

        const responses = await Promise.all(requests);
        const validMovies = responses
          .map(res => res.data)
          .filter(movie => movie.Response === 'True');

        setMovies(validMovies);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching trending movies:', err);
        setError('Failed to load trending movies.');
        setLoading(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="movie-list">
      <h2 >🔥 Trending Movies</h2>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default TrendingMovies;


