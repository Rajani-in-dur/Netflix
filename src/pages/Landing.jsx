import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import MovieCard from '../components/MovieCard'
import MovieModal from '../components/MovieModal'
import './Landing.css'

function Landing() {
  const [movies, setMovies] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await axios.get('https://www.omdbapi.com/?apikey=69b29c0c&s=marvel')
        if (response.data.Response === 'True') {
          setMovies(response.data.Search.slice(0, 12))
        }
      } catch (err) {
        console.error('Failed to fetch movies')
      }
    }
    fetchTrending()
  }, [])

  const handleMovieClick = async (imdbID) => {
    try {
      const response = await axios.get(`https://www.omdbapi.com/?apikey=69b29c0c&i=${imdbID}`)
      setSelectedMovie(response.data)
    } catch (err) {
      console.error('Failed to fetch movie details')
    }
  }

  return (
    <div className="landing">
      <nav className="landing-navbar">
        <h1 className="logo">MOVIEFLIX</h1>
        <div className="auth-buttons">
          <button onClick={() => navigate('/login')} className="login-btn">Login</button>
          <button onClick={() => navigate('/signup')} className="signup-btn">Sign Up</button>
        </div>
      </nav>

      <div className="hero">
        <h1>Unlimited movies, TV shows, and more</h1>
        <p>Watch anywhere. Cancel anytime.</p>
        <button onClick={() => navigate('/signup')} className="get-started">Get Started</button>
      </div>

      <div className="trending-section">
        <h2>Trending Now</h2>
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} onClick={() => handleMovieClick(movie.imdbID)} />
          ))}
        </div>
      </div>

      {selectedMovie && <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}
    </div>
  )
}

export default Landing
