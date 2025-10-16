import React, { useEffect, useState } from "react";
import "./row.css";
import MovieModal from "../movieModel/movieModel"; // ✅ correct path

const API_KEY = "88f6b6a7"; // your OMDB API key
const BASE_URL = "http://www.omdbapi.com/";

function Row({ title, searchTerm, isLarge }) {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Fetch movies from OMDB
  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}`);
        const data = await response.json();
        if (data.Search) {
          setMovies(data.Search);
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    }
    fetchMovies();
  }, [searchTerm]);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies
          .filter((movie) => movie.Poster && movie.Poster !== "N/A") // ✅ skip broken posters
          .map((movie) => (
            <img
              key={movie.imdbID}
              className={`row__poster ${isLarge ? "row__posterLarge" : ""}`}
              src={movie.Poster}
              alt={movie.Title}
              onClick={() => setSelectedMovie(movie)}
            />
          ))}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default Row;
