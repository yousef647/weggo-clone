import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type: String, required: true },
  images: [String],
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: {
    city: String,
    governorate: String
  },
  condition: { type: String, enum: ['New', 'Like New', 'Good', 'Fair', 'Poor'] },
  status: { type: String, enum: ['active', 'sold', 'reserved'], default: 'active' },
  views: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Listing', listingSchema);