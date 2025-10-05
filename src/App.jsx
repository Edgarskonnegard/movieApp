import { useState, useEffect } from "react";
import SearchBar from "./Components/SearchBar";
import MovieList from "./Components/MovieList";
import MovieDetails from "./Components/MovieDetails";
import Favorites from "./Components/Favorites";
import "./App.css";
import { GiPopcorn } from "react-icons/gi";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovieID, setSelectedMovieID] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);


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
      <button className="show-fav-btn" onClick={() => setShowFavorites(!showFavorites) & setSelectedMovieID(null)}>
        {showFavorites ? "Tillbaka till sök" : "Visa favoriter"}
      </button>
      <SearchBar onSearch={fetchMovies}/>

      {selectedMovieID ? (
        <MovieDetails 
          imdbID={selectedMovieID}
          favorites={favorites} 
          onToggleFavorite={toggleFavorite}
          onBack={handleMovieClick} />
        ) : (
          <MovieList 
            movies={showFavorites ? favorites : movies} 
            onMovieClick={handleMovieClick} 
            favorites={favorites} 
            onToggleFavorite={toggleFavorite}
          />
        )
        }
    </div>
  );
}

export default App;
