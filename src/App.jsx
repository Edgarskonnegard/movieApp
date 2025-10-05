import { useState, useEffect } from "react";
import SearchBar from "./Components/SearchBar";
import MovieList from "./Components/MovieList";
import MovieDetails from "./Components/MovieDetails";
import Favorites from "./Components/Favorites";
import TutorialView from "./Components/TutorialView";
import "./App.css";
import { GiPopcorn } from "react-icons/gi";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovieID, setSelectedMovieID] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);



  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if(stored) setFavorites(JSON.parse(stored));
  }, []);

  const toggleFavorite = (movie) => {
    let updated;
    if (favorites.some(f => f.imdbID === movie.imdbID))
    {
      updated = favorites.filter(f => f.imdbID !==movie.imdbID)
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  const fetchMovies = async (query) => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${query}`
    );
    const data = await res.json();
    setMovies(data.Search || []);
    setSelectedMovieID(null);
    setShowFavorites(false);
  };

  const handleMovieClick = (imdbID) => {
    setSelectedMovieID(imdbID);
  };

  return (
    <div className="app-container">
      <h1 className="app-header" >
        Movie 
          <GiPopcorn style={{ marginRight: "10px", color: "#ffcc00" }}/> 
        App</h1>
      <div className="top-buttons">
  <button
    className="top-btn"
    onClick={() => {
      setShowFavorites(true);
      setSelectedMovieID(null);
      setShowTutorial(false);
    }}
  >
   Favoriter
  </button>

  <button
    className="top-btn"
    onClick={() => {
      setShowTutorial(true);
      setSelectedMovieID(null);
      setShowFavorites(false);
    }}
  >
    📖 Tutorial
  </button>
</div>

      <SearchBar onSearch={fetchMovies}/>

    {showTutorial ? (
      <TutorialView onClose={() => setShowTutorial(false)} />
    ) : selectedMovieID ? (
      <MovieDetails
        imdbID={selectedMovieID}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onBack={() => setSelectedMovieID(null)}
      />
    ) : (showFavorites ? (
      <Favorites
        movies={favorites}
        onMovieClick={handleMovieClick}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onBack={() => setShowFavorites(false)}
      />) : (
      <MovieList
        movies={movies}
        onMovieClick={handleMovieClick}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />)
    )}
    </div>
  );
}

export default App;
