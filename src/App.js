import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useParams } from "react-router-dom";
import Header from "./Header";
import MovieForm from "./MovieForm";
import MovieDetailsPage from "./MovieDetailsPage"; // ✅ Imported from src/
import "./MovieList.css";
import { API_BASE } from "./config";


// ✅ User-facing movie list page
function MovieListPage() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const fetchMovies = (category = "All") => {
    let url = "http://localhost:5169/api/movies";
    if (category !== "All") {
      url = `http://localhost:5169/api/movies/category/${category}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header
        onSearch={setSearchTerm}
        onCategorySelect={(cat) => {
          setSelectedCategory(cat);
          fetchMovies(cat);
        }}
      />
      <h1 style={{ textAlign: "center", marginTop: "20px" }}></h1>
      <div className="movie-container">
        {filteredMovies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          filteredMovies.map((movie) => (
            <Link to={`/movie/${movie.id}`} key={movie.id} style={{ textDecoration: "none" }}>
              <div className="movie-card">
                <img src={movie.posterUrl} alt={movie.title} />
                <h2>{movie.title}</h2>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

// ✅ Admin dashboard page
function AdminPage() {
  const [movies, setMovies] = useState([]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>
      <MovieForm onMovieAdded={(newMovie) => setMovies([...movies, newMovie])} />
    </div>
  );
}

// ✅ Login page
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "password123") {
      onLogin(true);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Login</h1>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}
      >
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

// ✅ Main App with protected route
function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<MovieListPage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
      </Routes>
    </Router>
  );
}
async function loadMovies() {
  const response = await fetch(`${API_BASE}/movies`);
  const data = await response.json();
  console.log(data);
}


export default App;