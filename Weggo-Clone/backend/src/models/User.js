import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  location: {
    city: String,
    governorate: String
  },
  avatar: String,
  isVerified: { type: Boolean, default: false },
  rating: { type: Number, default: 4.5 }
}, { timestamps: true });

export default mongoose.model('User', userSchema);