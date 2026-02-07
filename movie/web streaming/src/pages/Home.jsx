import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../services/api";
import "../css/Home.css"

const Home = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                console.log(popularMovies);
                setMovies(popularMovies);
            } catch (err) {
                console.log(err);
                setError("Failed to load movies....");
            } finally {
                setLoading(false);
            }
        }
        loadPopularMovies();
    }, []);

    const handleSearch = async  (e) => {
        e.preventDefault();
        if(!searchQuery.trim()) return;
        if(loading) return;
        
        setLoading(true);
        try{    
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        }catch(err){
            console.log(err);
            console.log("failed to search movies");
        }finally{
            setLoading(false);
        }
    }
    return (
        <>
            <div className="home">
                <form onSubmit={handleSearch} className="search-from" >
                    <input
                        type="text"
                        className="search-input"
                        placeholder="enter movie name"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="search-button" type="submit">Search</button>
                </form>
                
                {error && <div className="error">{error}</div>}

                {loading ? (<div className="loading">Loading...</div>)
                    : <div className="movies-grid">
                        {/* {movies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        )
                        )} */}
                        {
                        movies.filter((movie) => (
                            movie.split()
                        ))
                        }
                    </div>
                }
            </div>
        </>
    )
}

export default Home;