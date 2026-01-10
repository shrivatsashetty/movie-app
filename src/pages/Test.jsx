import { useContext } from "react";
import CurrentMovieContext from "../contexts/CurrentMovieContext";

const Test = () => {
    const currentMovie = useContext(CurrentMovieContext);
    return (
        <div>
            <h1>Test</h1>
            <p>{JSON.stringify(currentMovie)}</p>
        </div>
    );
};

export default Test;
