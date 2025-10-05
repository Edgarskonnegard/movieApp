import "./TutorialView.css";

export default function TutorialView({ onClose }) {
  return (
    <div className="tutorial-view">
      <button className="tutorial-back-btn" onClick={onClose}>⬅</button>
      <h2>📖 Tutorial</h2>
      <p>Här får du en snabb genomgång av hur appens komponenter fungerar.</p>

      <div className="tutorial-section">
        <h3>🔍 SearchBar</h3>
        <p>Komponenten för att söka efter filmer via OMDB API.</p>
        <pre>
{`<SearchBar onSearch={fetchMovies} />`}
        </pre>
      </div>

      <div className="tutorial-section">
        <h3>🎞️ MovieList</h3>
        <p>Visar en lista med filmer, antingen från sökresultat eller favoriter.</p>
        <pre>
{`<MovieList 
  movies={movies} 
  onMovieClick={handleMovieClick} 
  favorites={favorites} 
  onToggleFavorite={toggleFavorite}
/>`}
        </pre>
      </div>

      <div className="tutorial-section">
        <h3>📄 MovieDetails</h3>
        <p>Visar detaljer om en vald film. Här kan du lägga till/ta bort favoriter.</p>
        <pre>
{`<MovieDetails 
  imdbID={selectedMovieID} 
  favorites={favorites} 
  onToggleFavorite={toggleFavorite} 
  onBack={() => setSelectedMovieID(null)} 
/>`}
        </pre>
      </div>

      <div className="tutorial-section">
        <h3>💖 Favorites</h3>
        <p>Visar en lista på dina sparade favoritfilmer, lagrade i localStorage.</p>
        <pre>
{`<Favorites 
  favorites={favorites} 
  onMovieClick={handleMovieClick} 
  onToggleFavorite={toggleFavorite} 
/>`}
        </pre>
      </div>

    </div>
  );
}
