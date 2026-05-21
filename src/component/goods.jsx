import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import MovieCard from './moviecards'; // Your card component
import './movie.css'; // Your styles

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

const CardSlider = () => {
  const [movies, setMovies] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(4);
  const sliderWindowRef = useRef(null);

  // Fetch trending movies by IMDb IDs
  useEffect(() => {
    async function fetchMovies() {
      try {
        const responses = await Promise.all(
          TRENDING_IDS.map(id =>
            axios.get(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
          )
        );
        const validMovies = responses
          .map(r => r.data)
          .filter(m => m.Response === 'True');
        setMovies(validMovies);
      } catch (error) {
        console.error('Error fetching movies:', error);
      }
    }
    fetchMovies();
  }, []);

  // Responsive visible cards count (4 on desktop ≥1200px)
  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth;
      if (width < 700) setVisibleCards(1);
      else if (width < 900) setVisibleCards(2);
      else if (width < 1200) setVisibleCards(3);
      else setVisibleCards(4);
      setCurrentIndex(0);
    };
    window.addEventListener('resize', updateVisibleCards);
    updateVisibleCards();
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, []);

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(prev + 1, movies.length - visibleCards));
  };

  // Calculate percentage translateX for sliding
  // each card takes (100 / visibleCards)% width,
  // so shift by currentIndex * (100 / movies.length * visibleCards)
  const translateXPercent = (currentIndex * 100) / visibleCards;

  return (
    <div className="slider-container" style={{ position: 'relative', overflow: 'hidden' }}>
      <button
        onClick={handlePrev}
        disabled={currentIndex === 0}
        className="slider-btn"
        style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
      >
        &lt;
      </button>

      <div className="slider-window" ref={sliderWindowRef} style={{ overflow: 'hidden' }}>
        <div
          className="slider-track"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${movies.length}, calc(100% / ${visibleCards}))`,
            transition: 'transform 0.4s ease',
            transform: `translateX(-${translateXPercent}%)`,
            gap: '10px',
          }}
        >
          {movies.map(movie => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={currentIndex >= movies.length - visibleCards}
        className="slider-btn"
        style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
      >
        &gt;
      </button>
    </div>
  );
};

export default CardSlider;


