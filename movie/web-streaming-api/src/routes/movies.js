import MoviesController from '../controllers/moviesController.js';

const setRoutes = (app, moviesData) => {
    const moviesController = new MoviesController(moviesData);

    // Serve movies at /api/movies
    app.get('/api/movies', moviesController.getMovies.bind(moviesController));
    app.get('/api/movies/search', moviesController.searchMovies.bind(moviesController));
};

export default setRoutes;