const express = require('express');
const { createMovie, searchMovies, getMovie } = require('../controllers/movieController');
const { validateRequest } = require('../middleware/validation');
const { movieSchema } = require('../validators/movieValidator');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, validateRequest(movieSchema), createMovie);
router.get('/', searchMovies);
router.get('/:id', getMovie);

module.exports = router;