import express from 'express';
import { createListing, getListings, getListingById } from '../controllers/listingController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getListings);
router.get('/:id', getListingById);
router.post('/', protect, createListing);

export default router;