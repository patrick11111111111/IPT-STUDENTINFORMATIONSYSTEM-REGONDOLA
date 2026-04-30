import { useState } from "react";

/* Material UI imports (all at the top) */
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemSecondaryAction from "@mui/material/ListItemSecondaryAction";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";
import DeleteIcon from "@mui/icons-material/Delete";

import "./MovieWatchList.css";

function MovieWatchList() {
  const [movieTitle, setMovieTitle] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const handleAddMovie = () => {
    if (movieTitle.trim() === "") {
      setError("Movie title cannot be empty.");
      return;
    }

    setMovies([
      ...movies,
      {
        id: Date.now(),
        title: movieTitle,
        watched: false,
      },
    ]);

    setMovieTitle("");
    setError("");
  };

  const toggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      )
    );
  };

  const removeMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  return (
    <Container maxWidth="sm" className="watchlist-container">
      <Typography variant="h4" className="title">
        Movie Watchlist
      </Typography>

      <div className="input-section">
        <TextField
          label="Movie Title"
          fullWidth
          value={movieTitle}
          onChange={(e) => setMovieTitle(e.target.value)}
        />
        <Button variant="contained" onClick={handleAddMovie}>
          Add
        </Button>
      </div>

      {error && (
        <Alert severity="error" className="error-message">
          {error}
        </Alert>
      )}

      <List>
        {movies.map((movie) => (
          <ListItem key={movie.id} divider className="movie-item">
            <ListItemText
              primary={movie.title}
              secondary={movie.watched ? "Watched" : "Unwatched"}
              className={movie.watched ? "watched" : ""}
            />

            <Button
              variant="outlined"
              size="small"
              onClick={() => toggleWatched(movie.id)}
              className="watch-btn"
            >
              {movie.watched ? "Unwatch" : "Watch"}
            </Button>

            <ListItemSecondaryAction>
              <IconButton color="error" onClick={() => removeMovie(movie.id)}>
                <DeleteIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default MovieWatchList;
