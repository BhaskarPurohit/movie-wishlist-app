const movieService = require('../services/movieService');

const createMovie = async (req, res) => {
  try {
    const movie = await movieService.createMovie(req.body);
    res.status(201).json(movie);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Movie already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

const searchMovies = async (req, res) => {
  try {
    const { q, genres, releaseYear, limit, page } = req.query;
    const movies = await movieService.searchMovies(q, {
      genres: genres ? genres.split(',') : [],
      releaseYear: releaseYear ? parseInt(releaseYear) : undefined,
      limit: limit ? parseInt(limit) : 20,
      skip: page ? (parseInt(page) - 1) * (parseInt(limit) || 20) : 0
    });

    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getMovie = async (req, res) => {
  try {
    const movie = await movieService.findMovieById(req.params.id);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createMovie, searchMovies, getMovie };