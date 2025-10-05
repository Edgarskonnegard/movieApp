import MovieCard from "./MovieCard";
import MovieDetails from "./MovieDetails";

export default function MovieList({ movies, onMovieClick, favorites, onToggleFavorite }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {movies.map((m) => (
        <MovieCard
          movie={m}
          onClick={() => onMovieClick && onMovieClick(m.imdbID)}
          isFavorite={favorites?.some(f => f.imdbID === m.imdbID)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
