import React from "react";

function MovieCard({ movie }) {
    return (
        <div className="movie-card cursor-pointer">
            <img
                src={
                    movie.poster_path
                        ? `https://image.tmdb.org/t/p/original/${movie.poster_path}`
                        : "/No-Poster-Vertical.png"
                }
                alt={movie.title}
            />

            <div className="mt-4">
                <h3>{movie.title}</h3>

                <div className="content">
                    <div className="rating">
                        <img src="/star.svg" alt="Star Icon" />
                        <p>{movie.vote_average? movie.vote_average.toFixed(1): "N/A"}</p>
                        <span>•</span>
                        <p className="lang" >{movie.original_language}</p>
                        <span>•</span>
                        <p className="year">
                            {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
                        </p>
                    </div>
                </div>
            </div>


        </div>
    );
}

export default MovieCard;
