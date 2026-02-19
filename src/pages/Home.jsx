import { useState } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'
import MovieModal from '../components/MovieModal'
import './Home.css'

function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)

  const searchMovies = async (e) => {
    e.preventDefault()
    if (!searchTerm.trim()) return

    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`https://www.omdbapi.com/?apikey=69b29c0c&s=${searchTerm}`)
      if (response.data.Response === 'True') {
        setMovies(response.data.Search)
      } else {
        setMovies([])
        setError('No movies found')
      }
    } catch (err) {
      setError('Failed to fetch movies')
    }
    setLoading(false)
  }

  const handleMovieClick = async (imdbID) => {
    try {
      const response = await axios.get(`https://www.omdbapi.com/?apikey=69b29c0c&i=${imdbID}`)
      setSelectedMovie(response.data)
    } catch (err) {
      console.error('Failed to fetch movie details')
    }
  }

  return (
    <div className="home">
      <Navbar />
      <div className="search-section">
        <form onSubmit={searchMovies}>
          <input
            type="text"
            placeholder="Search for movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      {loading && <div className="spinner"></div>}
      {error && <div className="error-message">{error}</div>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} onClick={() => handleMovieClick(movie.imdbID)} />
        ))}
      </div>

      {selectedMovie && <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}
    </div>
  )
}

export default Home
