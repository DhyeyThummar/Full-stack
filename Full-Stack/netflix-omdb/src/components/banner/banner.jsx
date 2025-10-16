import React, { useEffect, useState } from "react";
import "./banner.css";

const API_KEY = "88f6b6a7"; // your OMDB key
const BASE_URL = "http://www.omdbapi.com/";

function Banner({ searchTerm }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchBannerMovie() {
      try {
        const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}`);
        const data = await response.json();
        if (data.Search && data.Search.length > 0) {
          setMovie(data.Search[0]); // pick the first movie
        }
      } catch (error) {
        console.error("Error fetching banner movie:", error);
      }
    }
    fetchBannerMovie();
  }, [searchTerm]);

  return (
    <header
      className="banner"
      style={{
        backgroundSize: "cover",
        backgroundImage: movie ? `url(${movie.Poster})` : "none",
        backgroundPosition: "center center",
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">{movie?.Title || "Featured Movie"}</h1>
        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>
        <p className="banner__description">
          {movie?.Year ? `Released in ${movie.Year}` : "Enjoy this movie on MyFlix"}
        </p>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
}

export default Banner;
