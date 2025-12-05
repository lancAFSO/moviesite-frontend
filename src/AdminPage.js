import React, { useState } from "react";
import MovieForm from "./MovieForm";

function AdminPage() {
  const [movies, setMovies] = useState([]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>
      <MovieForm onMovieAdded={(newMovie) => setMovies([...movies, newMovie])} />
    </div>
  );
}

export default AdminPage;