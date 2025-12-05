import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5169/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) {
    return <div style={{ padding: "20px", color: "#F5F5F5" }}>Loading...</div>;
  }

  // ✅ Bookmark handler
  const handleBookmark = async () => {
    const token = localStorage.getItem("token"); // JWT saved at login
    if (!token) {
      alert("You must be logged in to bookmark movies.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5169/api/users/bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ movieId: movie.id }),
      });

      if (res.ok) {
        alert("Movie bookmarked successfully!");
      } else {
        const data = await res.json();
        alert(data.message || "Failed to bookmark movie.");
      }
    } catch (err) {
      console.error(err);
      alert("Error bookmarking movie.");
    }
  };

  return (
    <div style={{ padding: "2rem", background: "#121212", minHeight: "100vh", color: "#F5F5F5" }}>
      <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
        <img
          src={movie.posterUrl}
          alt={movie.title}
          style={{
            width: "300px",
            borderRadius: "8px",
            boxShadow: "0 0 20px #E53935",
          }}
        />

        <div style={{ maxWidth: "600px" }}>
          <h1 style={{ color: "#FF6F61", marginBottom: "10px" }}>{movie.title}</h1>
          <p style={{ fontSize: "1.1rem", marginBottom: "15px" }}>{movie.description}</p>

          <div style={{ lineHeight: "1.6", marginBottom: "20px" }}>
            <p><strong>Category:</strong> {movie.category}</p>
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Release Year:</strong> {movie.releaseYear}</p>
            <p><strong>Rating:</strong> ⭐ {movie.rating}/10</p>
          </div>

          {/* ✅ Watch Now button */}
          <a
            href="#"
            style={{
              display: "inline-block",
              backgroundColor: "#FF6F61",
              color: "#fff",
              padding: "12px 24px",
              borderRadius: "6px",
              fontWeight: "bold",
              textDecoration: "none",
              boxShadow: "0 0 10px #FF6F61",
              transition: "background 0.3s",
              marginRight: "10px",
            }}
            onClick={(e) => {
              e.preventDefault();
              alert("Watch Now feature coming soon!");
            }}
          >
            ▶ Watch Now
          </a>

          {/* ✅ Bookmark button */}
          <button
            onClick={handleBookmark}
            style={{
              backgroundColor: "#FFD700",
              color: "#000",
              padding: "12px 24px",
              borderRadius: "6px",
              fontWeight: "bold",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 0 10px #FFD700",
              transition: "background 0.3s",
            }}
          >
            ⭐ Bookmark
          </button>
        </div>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <Link
          to="/"
          style={{
            color: "#fff",
            backgroundColor: "#E53935",
            padding: "10px 20px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            transition: "background 0.3s",
          }}
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default MovieDetailsPage;