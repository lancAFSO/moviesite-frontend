import React, { useState } from "react";
import "./MovieForm.css";

function MovieForm({ onMovieAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [category, setCategory] = useState("Movies");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMovie = { title, description, posterUrl, category };

    fetch("http://localhost:5169/api/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMovie),
    })
      .then((res) => res.json())
      .then((data) => {
        onMovieAdded(data); // ✅ notify parent to refresh list
        setTitle("");
        setDescription("");
        setPosterUrl("");
        setCategory("Movies");
      })
      .catch((err) => console.error("Failed to add movie:", err));
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Add New Movie</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={posterUrl}
        onChange={(e) => setPosterUrl(e.target.value)}
        required
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Movies">Movies</option>
        <option value="TV Series">TV Series</option>
        <option value="K-Drama">K-Drama</option>
        <option value="Anime">Anime</option>
      </select>
      <button type="submit">Add Movie</button>
    </form>
  );
}

export default MovieForm;