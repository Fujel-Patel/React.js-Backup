import "../css/Favorites.css"
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
    const { favorites } = useMovieContext();

    if (favorites) {
        return <div className="favorites">
            <h2>Your Favorites Movies</h2>
            <div className="movies-grid">
                {favorites.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    }
    return (
        <>
            <div className="favorite-empty">
                <h2>No favorite movies yet</h2>
                <p>start adding your movies your favorite</p>
            </div>
        </>
    )
}

export default Favorites;