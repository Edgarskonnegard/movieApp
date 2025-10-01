import { useState } from "react";
import SearchBar from "./Components/SearchBar";
import MovieList from "./Components/MovieList";
import MovieDetails from "./Components/MovieDetails";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovieID, setSelectedMovieID] = useState(null);

  const fetchMovies = async (query) => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${query}`
    );
    const data = await res.json();
    setMovies(data.Search || []);
    setSelectedMovieID(null);
  };

  const handleMovieClick = (imdbID) => {
    setSelectedMovieID(imdbID);
  };

  return (
    <div>
      <h1>Movie App</h1>
      <SearchBar onSearch={fetchMovies}/>

      {selectedMovieID ? (
        <MovieDetails imdbID={selectedMovieID}/>
      ) : (
      <MovieList movies={movies} onMovieClick={handleMovieClick} />
      )}
    </div>
  );
}

export default App;
