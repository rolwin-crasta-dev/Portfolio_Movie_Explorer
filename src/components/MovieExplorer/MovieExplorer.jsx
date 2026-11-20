import { useState } from "react";
import { initialMovies } from "../../data/movies";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";

export default function MovieExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [favouriteIds, setFavouriteIds] = useState([]);

  const toggleFavourite = (id) => {
    setFavouriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const filteredMovies = initialMovies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const favouriteMovies = initialMovies.filter((movie) =>
    favouriteIds.includes(movie.id)
  );

  return (
    <div className="movie-explorer">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onReset={() => setSearchQuery("")}
      />

      <section className="results-section">
        <h3>Available Movies</h3>

        {/* Conditional Rendering logic (B3) */}
        {filteredMovies.length === 0 ? (
          <p className="message-box">No movies match your search query.</p>
        ) : (
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavourite={favouriteIds.includes(movie.id)}
                onToggleFavourite={toggleFavourite}
              />
            ))}
          </div>
        )}
      </section>

      {/* Favourite Movies section (B5) */}
      <section className="favourites-section">
        <h3>Favourite Movies ({favouriteMovies.length})</h3>
        {favouriteMovies.length === 0 ? (
          <p className="message-box secondary">No favourites added yet.</p>
        ) : (
          <div className="movie-grid">
            {favouriteMovies.map((movie) => (
              <MovieCard
                key={`fav-${movie.id}`}
                movie={movie}
                isFavourite={true}
                onToggleFavourite={toggleFavourite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}