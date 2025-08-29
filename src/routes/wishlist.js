const express = require('express');
const { addToWishlist, getWishlist, updateWishlistItem, removeFromWishlist } = require('../controllers/wishlistController');
const { validateRequest } = require('../middleware/validation');
const { wishlistSchema } = require('../validators/movieValidator');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/', validateRequest(wishlistSchema), addToWishlist);
router.get('/', getWishlist);
router.put('/:movieId', validateRequest(wishlistSchema), updateWishlistItem);
router.delete('/:movieId', removeFromWishlist);

module.exports = router;