# Web Streaming API

This project is a simple API for a movie streaming website. It provides endpoints to retrieve movie data, including movie posters, titles, and release dates.

## Project Structure

```
web-streaming-api
├── src
│   ├── controllers
│   │   └── moviesController.js
│   ├── routes
│   │   └── movies.js
│   ├── data
│   │   └── movies.json
│   └── app.js
├── package.json
└── README.md
```

## Getting Started

To set up and run the API, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd web-streaming-api
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the API:**
   ```
   npm start
   ```

   The API will start on `http://localhost:3000`.

## API Endpoints

- **GET /movies**
  - Retrieves a list of movies with their details including poster URL, title, and release date.

## Dependencies

This project uses the following npm packages:

- `express`: A web framework for Node.js.
- `body-parser`: Middleware to parse incoming request bodies.

## License

This project is licensed under the MIT License.