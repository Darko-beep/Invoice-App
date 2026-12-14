const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is missing in environment variables');
}

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: 'finly-db',
      bufferCommands: false,
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

connectDB();

module.exports = mongoose;