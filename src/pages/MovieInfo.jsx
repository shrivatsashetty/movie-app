import { List, Heart, Bookmark, Play, Info } from "lucide-react";
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";


// import { useContext } from "react";
// import CurrentMovieContext from "../contexts/CurrentMovieContext";

const MoviePage = () => {
    // 1. Initialize state as null or an empty object
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        // 2. Define the key you used to save the movie (e.g., 'selectedMovie')
        const savedMovie = sessionStorage.getItem("selectedMovie");

        if (savedMovie) {
            try {
                // 3. Parse and update the state
                setMovie(JSON.parse(savedMovie));
            } catch (error) {
                console.error(
                    "Failed to parse movie data from session storage:",
                    error
                );
            }
        }
    }, []); // Empty dependency array means this runs only once on mount

    // 4. Handle the "Loading" state while waiting for the effect to run
    if (!movie) {
        return (
            <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
                Loading movie details...
            </div>
        );
    }

    return (
        <div className="relative min-h-screen w-full font-sans text-white">
            {/* Background Layer */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('/BG.png')`, // Replace with actual backdrop
                }}
            >
                {/* Gradient Overlay to match the teal/dark tint */}
                <div className="absolute inset-0 bg-linear-to-r from-slate-900/95 via-slate-900/80 to-slate-800/60" />
            </div>

            {/* Main Content Container */}
            <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-8 lg:py-12">

                <Link to="/">                
                    <button className="btn-back my-4 cursor-pointer border-purple-400 border rounded-md"
                        type="button">
                        <img src="/btn-arrow-left.svg" alt="Back Button" />
                    </button>
                </Link>




                <div className="flex flex-col md:flex-row gap-8 md:items-start">
                    {/* Left Side: Poster */}
                    <div className="w-64 shrink-0 self-center overflow-hidden rounded-xl shadow-2xl md:self-start md:w-80">
                        <img
                            src={
                                movie.poster_path
                                    ? `https://image.tmdb.org/t/p/original/${movie.poster_path}`
                                    : "/No-Poster-Vertical.png"
                            }
                            alt="Movie Poster"
                            className="h-auto w-full object-cover"
                        />
                    </div>

                    {/* Right Side: Details */}
                    <div className="flex flex-col">
                        {/* Title Section */}
                        <section className="mb-6">
                            <h1 className="text-3xl text-left font-bold md:text-4xl">
                                {movie.title}
                            </h1>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-base text-slate-200">
                                <span className="border border-slate-500 px-1 py-0.5 ">
                                    U/A 16+
                                </span>
                                <span>• {movie.release_date}</span>
                                <span>• {movie.original_language}</span>
                            </div>
                        </section>

                        {/* Score and Actions */}
                        <section className="mb-8 flex flex-wrap items-center gap-5">
                            {/* Circular Progress (Simplified SVG) */}
                            <div className="flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer">
                                <div className="relative h-16 w-16">
                                    <svg
                                        className="h-full w-full"
                                        viewBox="0 0 36 36"
                                    >
                                        <circle
                                            cx="18"
                                            cy="18"
                                            r="16"
                                            fill="#081c22"
                                        />
                                        <circle
                                            cx="18"
                                            cy="18"
                                            r="16"
                                            fill="none"
                                            stroke="#21d07a"
                                            strokeWidth="2"
                                            strokeDasharray={`${Math.floor(
                                                movie.vote_average * 10
                                            )}, 100`}
                                            className="-rotate-90 origin-center"
                                        />
                                    </svg>
                                    <span className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                                        {Math.floor(movie.vote_average * 10)}
                                        <span className="text-[8px]">%</span>
                                    </span>
                                </div>
                                <span className="w-10 text-xs font-bold leading-tight">
                                    User Score
                                </span>
                            </div>

                            {/* Emoji Reactions */}
                            <div className="flex gap-1 text-xl">
                                <span className="cursor-pointer hover:scale-125 transition-transform">😆</span>
                                <span className="cursor-pointer hover:scale-125 transition-transform">😍</span>
                                <span className="cursor-pointer hover:scale-125 transition-transform">🤯</span>
                            </div>

                            {/* Vibe Button */}
                            <button className="flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-sm font-semibold border border-transparent hover:border-cyan-400 transition-all cursor-pointer">
                                What's your{" "}
                                <span className="border-b-2 border-cyan-400">
                                    Vibe
                                </span>
                                ? <Info size={14} />
                            </button>
                        </section>

                        <section className="mb-8 flex flex-wrap items-center gap-5">
                            {/* Icon Actions */}
                            <div className="flex gap-4">
                                <button className="flex h-12 w-12 items-center justify-center cursor-pointer rounded-full bg-slate-900 text-white hover:scale-110 transition-transform">
                                    <List size={18} fill="currentColor" />
                                </button>
                                <button className="flex h-12 w-12 items-center justify-center cursor-pointer rounded-full bg-slate-900 text-white hover:scale-110 transition-transform">
                                    <Heart size={18} fill="currentColor" />
                                </button>

                                <button className="flex h-12 w-12 items-center justify-center cursor-pointer rounded-full bg-slate-900 text-white hover:scale-110 transition-transform">
                                    <Bookmark size={18} fill="currentColor" />
                                </button>
                            </div>

                            {/* Play Trailer */}
                            <button className="flex items-center gap-2 font-semibold hover:text-slate-300 cursor-pointer">
                                <Play size={20} fill="currentColor" /> Play
                                Trailer
                            </button>
                        </section>

                        {/* Overview Section */}
                        <section className="mb-8">
                            <h3 className="mb-2 text-xl font-bold">Overview</h3>
                            <p className="max-w-3xl leading-relaxed text-slate-100">
                                {movie.overview}
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MoviePage;
