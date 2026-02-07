const BASE_URL = 'http://localhost:3000';

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/api/movies`);
    // console.log(response)
    const data = await response.json();
    return data
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/api/movies/search?query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data;
};