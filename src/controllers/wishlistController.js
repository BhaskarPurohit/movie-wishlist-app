const wishlistService = require('../services/wishlistService');
const movieService = require('../services/movieService');

const addToWishlist = async (req, res) => {
  try {
    const { movieId, status } = req.body;
    const userId = req.user.id;

    // Check if movie exists
    const movie = await movieService.findMovieById(movieId);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Check if already in wishlist
    const existingItem = await wishlistService.getWishlistItem(userId, movieId);
    if (existingItem) {
      return res.status(400).json({ error: 'Movie already in wishlist' });
    }

    const wishlistItem = await wishlistService.addToWishlist(userId, movieId, status);
    res.status(201).json(wishlistItem);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getWishlist = async (req, res) => {
  try {
    const { status } = req.query;
    const wishlist = await wishlistService.getUserWishlist(req.user.id, { status });
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateWishlistItem = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { status, rating } = req.body;
    const userId = req.user.id;

    // Validate that rating is only provided for watched movies
    if (rating && status !== 'Watched') {
      return res.status(400).json({ error: 'Rating can only be set for watched movies' });
    }

    const wishlistItem = await wishlistService.updateWishlistItem(userId, movieId, {
      status,
      rating
    });

    res.json(wishlistItem);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Wishlist item not found' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.id;

    await wishlistService.removeFromWishlist(userId, movieId);
    res.json({ message: 'Removed from wishlist' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Wishlist item not found' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  addToWishlist,
  getWishlist,
  updateWishlistItem,
  removeFromWishlist
};