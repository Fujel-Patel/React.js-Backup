import express from 'express';
import setRoutes from './routes/movies.js';
import fs from 'fs';
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for JSON parsing
app.use(express.json());
app.use(cors());

// Load movies data synchronously
const moviesData = JSON.parse(fs.readFileSync('./src/data/movies.json', 'utf-8'));

// Set up routes, passing moviesData
setRoutes(app, moviesData);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});