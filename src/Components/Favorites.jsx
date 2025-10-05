import MovieList from "./MovieList";
import "./Favorites.css"

export default function Favorites({ favorites, onMovieClick, onBack, onToggleFavorite }) {
  if (!favorites.length) return <p>Inga favoriter än!</p>;

  return (
    <div className="fav-movies">
      <button className="favorites-back-btn" onClick={onBack}>
        ⬅</button>
      <MovieList 
        movies={favorites} 
        onMovieClick={onMovieClick} 
        favorites={favorites} 
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}
