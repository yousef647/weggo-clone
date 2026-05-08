// backend/src/routes/wishlist.js
import express from 'express';
import { toggleLike, getUserWishlist } from '../controllers/wishlistController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/toggle/:listingId', protect, toggleLike);
router.get('/', protect, getUserWishlist);

export default router;