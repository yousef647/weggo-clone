import express from 'express';
import Listing from '../models/Listing.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { tab } = req.query;
    let query = { status: 'active' };

    if (tab === 'trending') {
      // Sort by views or createdAt
      const listings = await Listing.find(query)
        .sort({ views: -1, createdAt: -1 })
        .limit(12)
        .populate('seller', 'name rating');
      return res.json(listings);
    }

    if (tab === 'nearby') {
      // For demo - just return recent
      const listings = await Listing.find(query)
        .sort({ createdAt: -1 })
        .limit(12)
        .populate('seller', 'name rating');
      return res.json(listings);
    }

    // default: forYou / all
    const listings = await Listing.find(query)
      .sort({ createdAt: -1 })
      .limit(12)
      .populate('seller', 'name rating');

    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;