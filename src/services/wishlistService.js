const { prisma } = require('../../config/database');

const addToWishlist = async (userId, movieId, status = 'Want to Watch') => {
  return await prisma.wishlist.create({
    data: {
      userId,
      movieId,
      status
    },
    include: {
      movie: true
    }
  });
};

const getUserWishlist = async (userId, filters = {}) => {
  const where = { userId };

  if (filters.status) {
    where.status = filters.status;
  }

  return await prisma.wishlist.findMany({
    where,
    include: {
      movie: true
    },
    orderBy: { updatedAt: 'desc' }
  });
};

const updateWishlistItem = async (userId, movieId, updateData) => {
  return await prisma.wishlist.update({
    where: {
      userId_movieId: {
        userId,
        movieId
      }
    },
    data: updateData,
    include: {
      movie: true
    }
  });
};

const removeFromWishlist = async (userId, movieId) => {
  return await prisma.wishlist.delete({
    where: {
      userId_movieId: {
        userId,
        movieId
      }
    }
  });
};

const getWishlistItem = async (userId, movieId) => {
  return await prisma.wishlist.findUnique({
    where: {
      userId_movieId: {
        userId,
        movieId
      }
    }
  });
};

module.exports = {
  addToWishlist,
  getUserWishlist,
  updateWishlistItem,
  removeFromWishlist,
  getWishlistItem
};