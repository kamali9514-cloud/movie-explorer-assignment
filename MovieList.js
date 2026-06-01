import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./movies.css";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("rating");

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  let filteredMovies = movies.filter(
    (movie) =>
      movie.title &&
      movie.title.toLowerCase().includes(search.toLowerCase())
  );

  if (sortType === "rating") {
    filteredMovies.sort(
      (a, b) => b.vote_average - a.vote_average
    );
  } else if (sortType === "az") {
    filteredMovies.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  } else if (sortType === "za") {
    filteredMovies.sort((a, b) =>
      b.title.localeCompare(a.title)
    );
  }

  const topMovies = [...movies]
    .sort((a, b) => b.vote_average - a.vote_average)
    .slice(0, 5);

  return (
    <div className="container">
      <h1>🎬 Movie Explorer</h1>

      <div className="header-row">
        <input
          className="search-box"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          className="sort-dropdown"
        >
          <option value="rating">Sort by Rating</option>
          <option value="az">A → Z</option>
          <option value="za">Z → A</option>
        </select>
      </div>

      <h2>🏆 Top Rated Movies</h2>

      <div className="top-movies">
        {topMovies.map((movie) => (
          <div className="top-card" key={movie.id}>
            <h4>{movie.title}</h4>
            <p>⭐ {movie.vote_average}</p>
          </div>
        ))}
      </div>

      <p className="movie-count">
        Showing {filteredMovies.length} movies
      </p>

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="card-link"
          >
            <div className="movie-card">
              <h3>{movie.title}</h3>

              <p>{movie.tagline}</p>

              <strong
                className={
                  movie.vote_average >= 7
                    ? "good-rating"
                    : "average-rating"
                }
              >
                ⭐ {movie.vote_average}/10
              </strong>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MovieList;