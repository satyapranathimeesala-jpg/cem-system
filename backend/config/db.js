const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      console.log("❌ MONGO_URI is missing in .env");
      return;
    }

    await mongoose.connect(uri);

    console.log("MongoDB Connected 🚀");
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
  }
};

module.exports = connectDB;