import { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favourites, setFavourites] = useState([]);

  // Your OMDb API Key
  const API_KEY = "d1ac6fd";

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Please enter a movie name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
          query
        )}`
      );

      const data = await response.json();

      if (data.Response === "False") {
        setMovies([]);
        setError(data.Error || "No results found.");
      } else {
        const formattedMovies = data.Search.map((movie) => ({
          id: movie.imdbID,
          title: movie.Title,
          year: movie.Year,
          poster: movie.Poster !== "N/A" ? movie.Poster : null,
        }));

        setMovies(formattedMovies);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch movies. Please try again.");
    }

    setLoading(false);
  };

  // check if movie is already in favourites
  const isFavourite = (id) =>
    favourites.some((movie) => movie.id === id);

  // toggle favourite movie
  const handleToggleFavourite = (movie) => {
    setFavourites((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      if (exists) {
        // remove from favourites
        return prev.filter((m) => m.id !== movie.id);
      }
      // add to favourites
      return [...prev, movie];
    });
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Movie Search App 🎬</h1>
        <p>Search any movie by entering its title below.</p>
      </header>

      {/* Search Input */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Type a movie name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Loading Text */}
      {loading && <p className="loading">🔍 Searching...</p>}

      {/* Error Message */}
      {error && <p className="error">{error}</p>}

      {/* Movies Grid */}
      <section>
        <h2 className="section-title">Search Results</h2>
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <button
                className={`fav-btn ${
                  isFavourite(movie.id) ? "fav-active" : ""
                }`}
                onClick={() => handleToggleFavourite(movie)}
                aria-label="Toggle favourite"
              >
                {isFavourite(movie.id) ? "♥" : "♡"}
              </button>

              <div className="poster-wrapper">
                {movie.poster ? (
                  <img src={movie.poster} alt={movie.title} />
                ) : (
                  <div className="no-poster">No Image</div>
                )}
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.year}</p>
              </div>
            </div>
          ))}
          {movies.length === 0 && !loading && !error && (
            <p className="empty-text">
              Try searching for a movie to see results here.
            </p>
          )}
        </div>
      </section>

      {/* Favourites Section */}
      {favourites.length > 0 && (
        <section className="favourites-section">
          <h2 className="section-title">Favourites </h2>
          <div className="movies-grid">
            {favourites.map((movie) => (
              <div key={movie.id} className="movie-card">
                <button
                  className="fav-btn fav-active"
                  onClick={() => handleToggleFavourite(movie)}
                  aria-label="Remove from favourites"
                >
                  
                </button>
                <div className="poster-wrapper">
                  {movie.poster ? (
                    <img src={movie.poster} alt={movie.title} />
                  ) : (
                    <div className="no-poster">No Image</div>
                  )}
                </div>
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p>{movie.year}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
