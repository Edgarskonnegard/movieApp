import { useEffect, useState } from "react";

export default function MovieDetails({ imdbID }) {
  const [details, setDetails] = useState(null);
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  useEffect(() => {
    if (!imdbID) return;
    const fetchDetails = async () => {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`);
      const data = await res.json();
      setDetails(data);
    };
    if (imdbID) fetchDetails();
  }, [imdbID]);

  if (!details) return null;

  return (
    <div>
      <button onClick={() => setDetails(null)}>Tillbaka</button>
      <h2>{details.Title} ({details.Year})</h2>
      <img src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/200"} alt={details.Title} />
      <p><strong>Regissör:</strong> {details.Director}</p>
      <p><strong>Skådespelare:</strong> {details.Actors}</p>
      <p><strong>Plot:</strong> {details.Plot}</p>
      <p><strong>Genre:</strong> {details.Genre}</p>
      <p><strong>IMDB Rating:</strong> {details.imdbRating}</p>
    </div>
  );
}
