const mongoose = require("mongoose");

const partSchema = new mongoose.Schema({
  partName: {
    type: String,
    required: true,
    trim: true,
  },
  partNumber: {
    type: String,
    required: true,
    unique: true,
  },
  description: String,
  brand: String,
  category: String,
  price: Number,
  stock: {
    type: Number,
    default: 0,
  },
  tags: [String],
  images: [String], // Cloudinary URLs
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const Part = mongoose.model("Part", partSchema);

module.exports = Part;

// const User = mongoose.model("User", userSchema);

// module.exports = User;
