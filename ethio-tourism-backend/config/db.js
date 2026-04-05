const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.log('⚠️ MongoDB not connected (dev mode OK):', error.message);
    // Don't exit in dev mode - allows testing without MongoDB
  }
};

module.exports = connectDB;
