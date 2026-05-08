import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  listing: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Listing', 
    required: true 
  }
}, { timestamps: true });

// Prevent duplicate likes
wishlistSchema.index({ user: 1, listing: 1 }, { unique: true });

export default mongoose.model('wishlist', wishlistSchema);