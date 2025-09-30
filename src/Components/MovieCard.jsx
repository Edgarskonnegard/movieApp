export default function MovieCard({ title, year, poster, onClick }) {
  return (
    <div onClick={onClick} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", cursor: "pointer" }}>
      <img src={poster !== "N/A" ? poster : "https://via.placeholder.com/150"} alt={title} style={{ width: "150px" }} />
      <h3>{title}</h3>
      <p>{year}</p>
    </div>
  );
}
