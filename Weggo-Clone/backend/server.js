import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:5500", "http://localhost:5500"],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/auth', (await import('./routes/auth.js')).default);
app.use('/api/listings', (await import('./routes/listing.js')).default);
app.use('/api/wishlist', (await import('./routes/wishlist.js')).default);
app.use('/api/categories', (await import('./routes/category.js')).default);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Weggo Backend Running' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' MongoDB Connected'))
  .catch(err => console.error(' MongoDB Error:', err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});