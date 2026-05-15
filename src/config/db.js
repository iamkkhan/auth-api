const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri.includes("your_mongodb_connection_string_here")) {
    console.warn("MONGO_URI is not set. Add it to .env before using database routes.");
    return;
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};

module.exports = connectDB;
