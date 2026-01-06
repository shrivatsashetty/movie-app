import "./App.css";

import { useState, useEffect } from "react";
import { useDebounce } from "react-use";

import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
// import { updateSearchCount } from "./appwrite";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_BASE_URL = "https://api.themoviedb.org/3"

function App() {
    const [searchTerm, setSearchTerm] = useState("");

    const [errorMessage, setErrorMessage] = useState("");

    const [movieList, setMovieList] = useState([]);

    const [isLoading, setIsLoading] = useState(false)

    const [debounceSearchTerm, setDebounceSearchTerm] = useState("")


    const fetchMovies = async (query = "") => {

        setIsLoading(true);
        setErrorMessage("");
        
        try {
            const url = query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&sort_by=popularity.desc` : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`
            const options = {
                method: "GET",
                headers: {
                    accept: "application/json",
                    Authorization: `Bearer ${API_KEY}`,
                },
            };

            // fetch(url, options)
            //     .then((res) => res.json())
            //     .then((json) => console.log(json))
            //     .catch((err) => console.error(err));

            const response = await fetch(url, options);

            if (!response.ok) {
                throw new Error("Failed to fetch movies");
            }

            const data = await response.json();

            if(data.Response === "False") {
                setErrorMessage(data.Error || "Failed to fetch movies");
                setMovieList([]);
                return;
            }
            
            setMovieList(data.results || []);

            // if(query && data.results.length > 0) {
            //     await updateSearchCount(query, data.results[0]);
            // }
            

        } catch (err) {
            console.error(`Error Fetching Movies: ${err}`);
            setErrorMessage("Error Fetching Movies, Plz try again later");
        }
        finally {
            setIsLoading(false);
        }
    };

    useDebounce(() => setDebounceSearchTerm(searchTerm), 800, [searchTerm]);

    useEffect( () => {fetchMovies(debounceSearchTerm)}, [debounceSearchTerm] );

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
                    <h2 className="mt-10" >All Moves</h2>
                    
                    {isLoading ? (
                            <Spinner/>
                        ): errorMessage ? (
                            <p className="text-red-500" >{errorMessage}</p>
                        ): (
                            <ul>
                                {movieList.map( movie => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </ul>
                        )
                    }
                    
                </section>
            </div>
        </main>
    );
}

export default App;
