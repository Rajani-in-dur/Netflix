import './MovieModal.css'

function MovieModal({ movie, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="modal-body">
          <img 
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'} 
            alt={movie.Title}
          />
          <div className="modal-details">
            <h2>{movie.Title}</h2>
            <div className="movie-meta">
              <span>{movie.Year}</span>
              <span>{movie.Genre}</span>
              <span>⭐ {movie.imdbRating}</span>
            </div>
            <p className="plot">{movie.Plot}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieModal
