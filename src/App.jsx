import { useState } from "react";
import SearchBar from "./Components/SearchBar";
import MovieList from "./Components/MovieList";

function App() {
  const [movies, setMovies] = useState([]);

  const fetchMovies = async (query) => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${query}`
    );
    const data = await res.json();
    setMovies(data.Search || []);
  };

  const handleMovieClick = (imdbID) => {
    console.log("Klickade på film:", imdbID);
    // Här kan vi senare visa MovieDetails
  };

  return (
    <div>
      <h1>Movie App</h1>
      <SearchBar onSearch={fetchMovies}/>
      <MovieList movies={movies} onMovieClick={handleMovieClick} />
    </div>
  );
}

export default App;
