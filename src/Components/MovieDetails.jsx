import { useEffect, useState } from "react";
import "./MovieDetails.css"

export default function MovieDetails({ imdbID , favorites, onToggleFavorite, onBack}) {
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
  
  const isFavorite = favorites.some(fav => fav.imdbID === details.imdbID)

  return (
      <div className="movie-details">
      <img src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/200"} alt={details.Title} />
      <div className="movie-details-info">
        <h2>{details.Title} ({details.Year})</h2>
        <p className="plot"><strong></strong> {details.Plot}</p>
        <p><strong>Regissör:</strong> {details.Director}</p>
        <p><strong>Skådespelare:</strong> {details.Actors}</p>
        <p><strong>Genre:</strong> {details.Genre}</p>
        <p><strong>IMDB Rating:</strong> {details.imdbRating}</p>
        <div className="movie-details-actions">
            <button className="back-btn" onClick={() => onBack(null)}>⬅</button>
            <button className="favorite-btn" onClick={() => onToggleFavorite({
                    imdbID: details.imdbID,
                    Title: details.Title,
                    Year: details.Year,
                    Poster: details.Poster
                })}
                >
                {isFavorite ? "💖" : "🤍"}
                </button>
        </div>
      </div>
    </div>
  );
}
