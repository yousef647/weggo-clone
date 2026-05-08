import express from 'express';
import Listing from '../models/Listing.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const listings = await Listing.find({ status: 'active' })
      .sort({ views: -1 })
      .limit(8)
      .populate('seller', 'name rating');
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;