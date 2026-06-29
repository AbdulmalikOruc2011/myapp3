import React, { useState } from "react";
import "./App.css";
function App() {
  const [cinema] = useState({
    name: "Premium Cinema Portal",
    rating: "9.5 / 10"
  });
  const [movies] = useState([
    { id: 1, name: "Inception", genre: "Sci-Fi / Action", director: "Christopher Nolan", imdb: "IMDb: 8.8", finance: "$10", description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", img: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg" },
    { id: 2, name: "Interstellar", genre: "Sci-Fi / Drama", director: "Christopher Nolan", imdb: "IMDb: 8.7", finance: "$12", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", img: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWYwXkEyXkFqcGc@._V1_.jpg" },
    { id: 3, name: "The Dark Knight", genre: "Action / Crime", director: "Christopher Nolan", imdb: "IMDb: 9.0", finance: "$15", description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.", img: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg" }
  ]);
  const [feedbacks] = useState([
    { id: 1, text: "The audio quality and screen resolution are absolutely breathtaking!" },
    { id: 2, text: "Super comfortable seats and highly professional staff. Highly recommended!" },
    { id: 3, text: "Ticket prices are extremely reasonable for the premium experience provided." }
  ]);
  return (
    <div className="cinema-container">
      <header className="cinema-header">
        <div className="cinema-info">
          <h1>{cinema.name}</h1>
        </div>
        <div className="cinema-rating">
          <span>Rating: {cinema.rating}</span>
        </div>
      </header>
      <main className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <div className="movie-img-circle">
              <img src={movie.img} alt={movie.name} />
            </div>
            <div className="movie-badge-row">
              <span className="badge-imdb">{movie.imdb}</span>
              <span className="badge-finance">{movie.finance}</span>
            </div>
            <div className="movie-details">
              <h3>{movie.name}</h3>
              <p><strong>Genre:</strong> {movie.genre}</p>
              <p><strong>Director:</strong> {movie.director}</p>
              <p className="movie-desc">{movie.description}</p>
            </div>
          </div>
        ))}
      </main>
      <section className="feedback-section">
        <h2>Cinema Reviews & Feedback</h2>
        <div className="feedback-list">
          {feedbacks.map((fb) => (
            <div key={fb.id} className="feedback-item">
              "{fb.text}"
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export default App;