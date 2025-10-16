import React, { useEffect, useState } from "react";
import "./MovieModel.css";

const API_KEY = "http://www.omdbapi.com/?i=tt3896198&apikey=88f6b6a7";

function MovieModel({ movie, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    async function fetchDetails() {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=full`
      );
      const data = await res.json();
      setDetails(data);
    }
    fetchDetails();
  }, [movie]);

  return (
    <div className="modal__overlay" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>
          ✖
        </button>
        {details ? (
          <div className="modal__body">
            <h2>{details.Title}</h2>
            <p>
              <strong>Year:</strong> {details.Year}
            </p>
            <p>
              <strong>Genre:</strong> {details.Genre}
            </p>
            <p>
              <strong>Actors:</strong> {details.Actors}
            </p>
            <p>{details.Plot}</p>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}

export default MovieModel;
