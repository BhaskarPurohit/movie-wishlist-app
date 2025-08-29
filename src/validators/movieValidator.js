const Joi = require('joi');

const movieSchema = Joi.object({
  title: Joi.string().required(),
  releaseYear: Joi.number().integer().min(1888).max(new Date().getFullYear() + 5),
  genres: Joi.array().items(Joi.string()).min(1).required(),
  director: Joi.string().required(),
  cast: Joi.array().items(Joi.string()).min(1).required(),
  tmdbId: Joi.number().integer().optional()
});

const wishlistSchema = Joi.object({
  status: Joi.string().valid('Want to Watch', 'Watched').default('Want to Watch'),
  rating: Joi.number().integer().min(1).max(5).optional()
});

module.exports = { movieSchema, wishlistSchema };