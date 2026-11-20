export default function MovieCard({ movie, isFavourite, onToggleFavourite }) {
  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} className="movie-poster" />
      <div className="movie-details">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-meta">{movie.year} • {movie.genre}</p>
        <p className="movie-rating">⭐ {movie.rating} / 10</p>
        <button
          className={`btn-fav ${isFavourite ? "is-fav" : ""}`}
          onClick={() => onToggleFavourite(movie.id)}
        >
          {isFavourite ? "★ Remove Favourite" : "☆ Add to Favourite"}
        </button>
      </div>
    </div>
  );
}