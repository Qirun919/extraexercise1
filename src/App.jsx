import React, { useState } from "react";
import { useFormStatus } from "react-dom";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

const movies = [
  { id: 1, title: "Zorro", statusId: "status-1", genre: "Action" },
  { id: 2, title: "Alien", statusId: "status-1", genre: "Sci-Fi" },
  { id: 3, title: "Matrix", statusId: "status-1", genre: "Sci-Fi" },
  { id: 4, title: "Coco", statusId: "status-1", genre: "Animation" },
  { id: 5, title: "Batman", statusId: "status-1", genre: "Action" },
  // add more movies here...
];

function App() {
  // Your code here
  const [watchlist, setWatchlist] = useState([]);

  const handleAdd = (movie) => {
    setWatchlist([...watchlist, { ...movie, status: "(Unwatched)" }]);
  };

  const toggleWatched = (id) => {
    setWatchlist(
      watchlist.map((movie) => {
        if (movie.id === id) {
          if (movie.status === "(watched)") {
            return { ...movie, status: "(Unwatched)" };
          } else {
            return { ...movie, status: "(watched)" };
          }
        } else {
          return movie;
        }
      })
    );
  };

  return (
    <Container>
      <h1>Movie Watchlist Manager</h1>
      <h2>Available Movies</h2>

      <Card>
        {movies.map((movie) => (
          <div key={movie.id}>
            {movie.title} - {movie.genre}
            <Button
              style={{ backgroundColor: "#0d6efd", color: "#f5f5f5" }}
              onClick={() => handleAdd(movie)}
              disabled={watchlist.find((m) => m.id === movie.id)}
            >
              {watchlist.find((m) => m.id === movie.id)
                ? "Added to Watchlist"
                : "Add to Watchlist"}
            </Button>
          </div>
        ))}
      </Card>
      <h2>Watchlist</h2>
      <ul>
        {watchlist.map((movie) => (
          <li key={movie.id}>
            {movie.title}
            <span>{movie.status} </span>
            <div>
              <Button
                style={{ backgroundColor: " #198754", color: "#f5f5f5" }}
                onClick={() => toggleWatched(movie.id)}
              >
                Marked As{" "}
                {movie.status === "watched" ? "Unwatched" : "watched"}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}

export default App;
