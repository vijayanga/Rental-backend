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
});

module.exports = mongoose.model("Property", PropertySchema);
