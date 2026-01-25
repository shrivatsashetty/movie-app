import { useState, useEffect, useMemo } from "react";
import { useDebounce } from "react-use";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedMovie } from "../redux/selectedMovie/selectedMovieSlice";

import Search from "../components/Search";
import Spinner from "../components/Spinner";
import MovieCard from "../components/MovieCard";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_BASE_URL = "https://api.themoviedb.org/3";

const POSTER_PER_PAGE = 4;

function App() {
    const [searchTerm, setSearchTerm] = useState("");

    const [errorMessage, setErrorMessage] = useState("");

    const [movieList, setMovieList] = useState([]);

    /* using Memoised values */
    const numMovies = useMemo(() => movieList.length, [movieList]);

    const numPages = useMemo(
        () => Math.ceil(numMovies / POSTER_PER_PAGE),
        [numMovies]
    );

    const [isLoading, setIsLoading] = useState(false);

    const [debounceSearchTerm, setDebounceSearchTerm] = useState("");

    const [currentPage, setCurrentPage] = useState(0);

    // create a variable to hold redux state
    const selectedMovie = useSelector((state) => state.selectedMovie.value);
    const dispatch = useDispatch();

    const fetchMovies = async (query = "") => {
        setIsLoading(true);
        setErrorMessage("");

        try {
            const url = query
                ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(
                      query
                  )}&include_adult=false&sort_by=popularity.desc`
                : `${API_BASE_URL}/discover/movie?include_adult=false&sort_by=popularity.desc`;
            const options = {
                method: "GET",
                headers: {
                    accept: "application/json",
                    Authorization: `Bearer ${API_KEY}`,
                },
            };

            const response = await fetch(url, options);

            if (!response.ok) {
                throw new Error("Failed to fetch movies");
            }

            const data = await response.json();

            if (data.Response === "False") {
                setErrorMessage(data.Error || "Failed to fetch movies");
                setMovieList([]);
                return;
            }

            setMovieList(data.results || []);

            console.log(data.results);
        } catch (err) {
            console.error(`Error Fetching Movies: ${err}`);
            setErrorMessage("Error Fetching Movies, Plz try again later");
        } finally {
            setIsLoading(false);
            setCurrentPage(0);
        }
    };

    useDebounce(() => setDebounceSearchTerm(searchTerm), 800, [searchTerm]);

    useEffect(() => {
        fetchMovies(debounceSearchTerm);
    }, [debounceSearchTerm]);

    // to set the selected movie to the session storage for access across pages
    useEffect(() => {

        sessionStorage.setItem("selectedMovie", JSON.stringify(selectedMovie));
        console.log("Current Movie Set!!!");

    }, [selectedMovie]);

    return (
        <main className="bg-[url(/BG.png)] ">
            <div className="pattern"></div>

            <div className="wrapper">
                <header>
                    <h1>
                        <img src="/hero-img.png" alt="Hero Banner" />
                        Find <span className="text-gradient">Movies</span>{" "}
                        You'll Enjoy Without the Hassle
                    </h1>

                    <Search
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                    />
                </header>

                <section className="all-movies">
                    <h2 className="mt-10">All Moves</h2>

                    {isLoading ? (
                        <Spinner />
                    ) : errorMessage ? (
                        <p className="text-red-500">{errorMessage}</p>
                    ) : (
                        <div className="movie-cards flex flex-col gap-7">
                            <ul>
                                {movieList
                                    .slice(currentPage * 4, currentPage * 4 + 4)
                                    .map((movie) => (
                                        <MovieCard
                                            key={movie.id}
                                            movie={movie}
                                            onClickFunction={() => dispatch(setSelectedMovie(movie))}
                                        />
                                    ))}
                            </ul>

                            <div
                                className="btn-paginate
                                        flex
                                        justify-between
                                        "
                            >
                                <button
                                    type="button"
                                    title="Previous"
                                    className="cursor-pointer"
                                    onClick={() => {
                                        if (currentPage !== 0) {
                                            setCurrentPage(
                                                (currentPage) => currentPage - 1
                                            );
                                        }
                                    }}
                                >
                                    <img
                                        src="/btn-arrow-left.svg"
                                        alt="Paginate Left"
                                    />
                                </button>

                                <button
                                    type="button"
                                    title="Next"
                                    className="cursor-pointer"
                                    onClick={() => {
                                        if (currentPage !== numPages - 1) {
                                            setCurrentPage(
                                                (currentPage) => currentPage + 1
                                            );
                                        }
                                    }}
                                >
                                    <img
                                        src="/btn-arrow-right.svg"
                                        alt="Paginate Left"
                                    />
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default App;
