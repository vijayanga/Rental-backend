const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  propertyType: {
    type: String,
    required: true,
  },
  availability: {
    type: String,
    enum: ["Available", "Not Available"],
    required: true,
  },
  image: {
    type: String,
    required: false,
  }, // Store Cloudinary image URL
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Reference to the User model
    required: true,
  },
});

module.exports = mongoose.model("Property", PropertySchema);
