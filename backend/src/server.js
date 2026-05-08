// backend/src/server.js
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: ["http://localhost:5500", "http://127.0.0.1:5500", "http://localhost:3000"],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// API Routes
app.use('/api/auth', (await import('./routes/auth.js')).default);
app.use('/api/listings', (await import('./routes/listing.js')).default);
app.use('/api/wishlist', (await import('./routes/wishlist.js')).default);

// Frontend-specific endpoints
app.use('/api/feed', (await import('./routes/feed.js')).default);
app.use('/api/premium', (await import('./routes/premium.js')).default);
app.use('/api/categories', (await import('./routes/categories.js')).default);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Weggo Backend is Running'
  });
});

connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});