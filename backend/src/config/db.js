import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Optional: Log database name
    console.log(`📊 Database Name: ${conn.connection.name}`);
    
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1); // Stop the app if DB fails to connect
  }
};

// Handle disconnection
mongoose.connection.on('disconnected', () => {
  console.log('❌ MongoDB Disconnected. Trying to reconnect...');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB Error:', err);
});

export default connectDB;