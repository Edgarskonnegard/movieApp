import MovieCard from "./MovieCard";
import MovieDetails from "./MovieDetails";

export default function MovieList({ movies, onMovieClick }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {movies.map((m) => (
        <MovieCard
          key={m.imdbID}
          title={m.Title}
          year={m.Year}
          poster={m.Poster}
          onClick={() => onMovieClick && onMovieClick(m.imdbID)}
        />
      ))}
    </div>
  );
}
