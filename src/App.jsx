import './App.css'
import HomePage from './component/button'
import Nav from './component/nav_bar'
import { Routes, Route } from 'react-router-dom'
import Clgoods from './component/goods'
import Princing from './component/pricing'
import TrendingMovies from './component/movie.jsx';
import MovieDetails from './component/movieDetails.jsx'
import NotFound from './component/NotFound.jsx';


function App() {
  return (
    <>
      <Nav />
      <div className='you'>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/About' element={<Clgoods />} />
          <Route path='/Contact' element={<Princing />} />
          <Route path='/Services' element={<TrendingMovies />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      
      </div>
      
    </>
  )
}

export default App
