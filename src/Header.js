import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header({ onSearch, onCategorySelect }) {
  return (
    <header className="header">
    <div className="logo" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    <img src="/posters/shifthublogo.png" alt="ShiftHub logo" style={{ height: "40px" }} />
    <span style={{ fontWeight: "bold", fontSize: "1.2rem", color: "#fff" }}>ShiftHub</span>
    </div>
      <nav className="nav-links">
        {/* User navigation buttons */}
        <button onClick={() => onCategorySelect("All")}>Home</button>
        <button onClick={() => onCategorySelect("Movies")}>Movies</button>
        <button onClick={() => onCategorySelect("TV Series")}>TV Series</button>
        <button onClick={() => onCategorySelect("K-Drama")}>K-Drama</button>
        <button onClick={() => onCategorySelect("Anime")}>Anime</button>

        
      </nav>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => onSearch(e.target.value)}
        />
        <button>🔍</button>
      </div>
    </header>
  );
}

export default Header;