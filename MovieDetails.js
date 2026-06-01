import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MovieDetails(props) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${props.match.params.id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [props.match.params.id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">
        ← Back to Movies
      </Link>

      <h1>{movie.title}</h1>

      {Object.keys(movie).map(key => (
        <p key={key}>
          <strong>{key}:</strong>{" "}
{key === "release_date"
  ? movie[key]
  : key === "runtime"
  ? `${movie[key]} minutes`
  : String(movie[key])}
        </p>
      ))}
    </div>
  );
}

export default MovieDetails;