// backend/src/controllers/wishlistController.js
import Wishlist from '../models/wishlist.js';
import Listing from '../models/Listing.js';

export const toggleLike = async (req, res) => {
  try {
    const { listingId } = req.params;
    const userId = req.user.id;

    // Check if already liked
    const existing = await Wishlist.findOne({ user: userId, listing: listingId });

    if (existing) {
      // Remove like
      await Wishlist.findByIdAndDelete(existing._id);
      return res.json({ success: true, liked: false, message: "Removed from wishlist" });
    } else {
      // Add like
      await Wishlist.create({ user: userId, listing: listingId });
      return res.json({ success: true, liked: true, message: "Added to wishlist" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const wishlist = await Wishlist.find({ user: userId })
      .populate({
        path: 'listing',
        populate: { path: 'seller', select: 'name rating' }
      });
    
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};