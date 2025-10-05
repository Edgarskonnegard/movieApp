import "./MovieCard.css";

export default function MovieCard({ movie, onClick, isFavorite, onToggleFavorite }) {
  return (
    <div className="movie-card" onClick={onClick} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", cursor: "pointer" }}>
       <img 
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"} 
        alt={movie.Title} 
        style={{ width: "150px" }} 
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <button 
      className="favorite-btn"
      onClick={(e) => {
        e.stopPropagation();
        onToggleFavorite(movie)}}>
        {isFavorite ? "💖" : "🤍"}
      </button>
    </div>
  );
}
