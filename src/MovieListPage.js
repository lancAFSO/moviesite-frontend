import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MovieList.css";

function MovieListPage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5169/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  return (
    <div className="movie-container">
      {movies.map((movie) => (
        <Link to={`/movie/${movie.id}`} key={movie.id} style={{ textDecoration: "none" }}>
          <div className="movie-card">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              style={{ width: "200px", height: "300px", objectFit: "cover" }}
            />
            <h2>{movie.title}</h2>
            <p>{movie.description}</p>
            <p style={{ fontStyle: "italic", color: "#888" }}>{movie.category}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default MovieListPage;