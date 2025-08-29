const { prisma } = require('../../config/database');

const createMovie = async (movieData) => {
  return await prisma.movie.create({
    data: movieData
  });
};

const findMovieById = async (movieId) => {
  return await prisma.movie.findUnique({
    where: { id: movieId }
  });
};

const findMovieByTmdbId = async (tmdbId) => {
  return await prisma.movie.findUnique({
    where: { tmdbId }
  });
};

const searchMovies = async (query, filters = {}) => {
  const where = {};

  if (query) {
    where.OR = [
      { title: { contains: query, mode: 'insensitive' } },
      { director: { contains: query, mode: 'insensitive' } }
    ];
  }

  if (filters.genres && filters.genres.length > 0) {
    where.genres = { hasSome: filters.genres };
  }

  if (filters.releaseYear) {
    where.releaseYear = filters.releaseYear;
  }

  return await prisma.movie.findMany({
    where,
    take: filters.limit || 20,
    skip: filters.skip || 0,
    orderBy: { createdAt: 'desc' }
  });
};

module.exports = {
  createMovie,
  findMovieById,
  findMovieByTmdbId,
  searchMovies
};