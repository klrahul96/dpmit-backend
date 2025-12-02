const mongoose = require('mongoose');

async function connectDB(uri) {
  try {
    if (!uri) {
      console.error("❌ MONGO_URI missing! Set it in environment variables.");
      process.exit(1);
    }

    await mongoose.connect(uri);
    console.log("🚀 MongoDB Atlas Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
