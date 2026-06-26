import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1 className="section-title">Movie List Section</h1>
        <div className="movie-container">
          {/* Add a key prop when mapping movies */}
          {movies.map((movie, index) => (
            <div key={index} className="movie-card">
              <img
                src={movie.image}
                alt={movie.title}
                className="movie-image"
              />
              <div className="movie-info">
                <p>
                  <strong>Title:</strong> {movie.title}
                </p>
                <p>
                  <strong>Year:</strong> {movie.year}
                </p>
                <p>
                  <strong>Runtime:</strong> {movie.runtime}
                </p>
                <div className="movie-genres">
                  <strong>Genres:</strong>
                  {/* Add a key prop when mapping genres */}
                  {movie.genres.map((genre, gIndex) => (
                    <span key={gIndex} className="genre-tag">
                      {genre}
                    </span>
                  ))}
                </div>
                <p>
                  <strong>IMDB Ratings:</strong> {movie.imdbRating}
                </p>
                <p>
                  <strong>IMDB Votes:</strong> {movie.imdbVotes}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export default App;
