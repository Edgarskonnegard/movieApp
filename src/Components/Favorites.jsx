import MovieList from "./MovieList";

export default function Favorites({ favorites, onMovieClick, onToggleFavorite }) {
  if (!favorites.length) return <p>Inga favoriter än!</p>;

  return (
    <div>
      <h2>Dina favoriter</h2>
      <MovieList 
        movies={favorites} 
        onMovieClick={onMovieClick} 
        favorites={favorites} 
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}
