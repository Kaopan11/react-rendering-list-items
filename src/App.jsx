import movies from "./data/movies";

function MovieCard({ movie }) {
  return (
    <article className="flex items-start gap-6 rounded-[18px] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.1)]">
      <img
        src={movie.image}
        alt={movie.title}
        className="h-[120px] w-[120px] shrink-0 rounded-[10px] object-cover"
      />
      <div className="flex flex-col text-[15px] leading-7 text-black">
        <p>Title: {movie.title}</p>
        <p>Year: {movie.year}</p>
        <p>Runtime: {movie.runtime}</p>
        <p>Director: {movie.director}</p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>Genres:</span>
          {movie.genres.map((genre, key) => (
            <span
              key={key}
              className="rounded-full bg-[#e9a694] px-3 py-0.5 text-sm"
            >
              {genre}
            </span>
          ))}
        </div>
        <p>IMDB Ratings: {movie.imdbRating}</p>
        <p>IMDB Votes: {movie.imdbVotes}</p>
      </div>
    </article>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <section className="movie-list-section mx-auto flex w-full max-w-[680px] flex-col gap-5 px-4 py-12">
        <h1 className="mb-1 text-center text-[22px] font-bold tracking-tight text-black">
          Movie List Section
        </h1>
        {movies.map((movie) => (
          <MovieCard key={movie.title} movie={movie} />
        ))}
      </section>
    </div>
  );
}

export default App;
