import { useState } from "react";
import SearchBar from "./Components/SearchBar";

function App() {
  const [movies, setMovies] = useState([]);

  const fetchMovies = async (query) => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${query}`
    );
    const data = await res.json();
    setMovies(data.Search || []);
  };

  return (
    <div>
      <h1>Movie App</h1>
      <SearchBar onSearch={fetchMovies}/>
      <ul>
        {movies.map((m) => (
          <li key={m.imdbID}>{m.Title} ({m.Year})</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
