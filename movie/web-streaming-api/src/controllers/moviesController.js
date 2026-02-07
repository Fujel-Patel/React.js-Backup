class MoviesController {
    constructor(moviesData) {
        this.moviesData = moviesData;
    }

    getMovies(req, res) {
        if (!this.moviesData) {
            return res.status(500).json({ error: "Movies data not loaded." });
        }
        res.json(this.moviesData);
    }

     searchMovies(req, res) {
        const query = req.query.query?.toLowerCase() || '';
        if (!query) {
            return res.status(400).json({ error: "Missing search query." });
        }
        const results = this.moviesData.filter(movie =>
            movie.title.toLowerCase().includes(query)
        );
        res.json(results);
    }
}
export default MoviesController;